const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  name: { type: String, required: true },
  email: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'], default: 'Pending' },
  aiAnalysis: {
    priority: { type: String, default: 'Not Analyzed' },
    department: { type: String, default: 'Not Assigned' },
    summary: { type: String },
    autoResponse: { type: String }
  }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
