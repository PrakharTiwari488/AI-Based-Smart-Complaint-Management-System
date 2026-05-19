const { GoogleGenerativeAI } = require('@google/generative-ai');
const Complaint = require('../models/Complaint');

const analyzeComplaint = async (req, res) => {
  try {
    const { complaintId } = req.body;
    const complaint = await Complaint.findById(complaintId);
    
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    
    // Check if API key is missing or is the default placeholder
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      console.error('AI Analysis Error: Missing or invalid Gemini API Key');
      return res.status(500).json({ message: 'Gemini API key is not configured properly in the backend.' });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are an AI assistant for a Smart Complaint Management System.
    Analyze the following user complaint:
    
    Title: ${complaint.title}
    Description: ${complaint.description}
    Category: ${complaint.category}

    You must respond ONLY with a raw, valid JSON object exactly matching this structure, with no markdown formatting or backticks:
    {
      "priority": "High", // Must be exactly High, Medium, or Low
      "department": "Suggested department name",
      "summary": "A short 1-2 sentence summary of the issue",
      "autoResponse": "A polite response message to the user acknowledging their specific issue"
    }`;

    console.log('Sending request to Gemini API...');
    const result = await model.generateContent(prompt);
    let text = result.response.text();
    
    // Defensive parsing to handle potential markdown wrappers from Gemini
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    let analysisData;
    try {
      analysisData = JSON.parse(text);
    } catch (parseError) {
      console.error('Detailed Gemini Error - Failed to parse JSON:', text);
      return res.status(500).json({ message: 'Error parsing AI response', error: parseError.message });
    }
    
    // Save to database
    complaint.aiAnalysis = {
      priority: analysisData.priority || 'Not Analyzed',
      department: analysisData.department || 'Not Assigned',
      summary: analysisData.summary || 'Summary unavailable',
      autoResponse: analysisData.autoResponse || 'Response unavailable'
    };
    
    await complaint.save();
    console.log('AI Analysis completed successfully');
    res.json(complaint);
    
  } catch (error) {
    console.error('Detailed Gemini Error:', error);
    res.status(500).json({ message: 'Failed to analyze complaint using AI', error: error.message });
  }
};

module.exports = { analyzeComplaint };


