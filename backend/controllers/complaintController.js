const Complaint = require('../models/Complaint');

const getComplaints = async (req, res) => {
  try {
    const { location } = req.query;
    let query = {};
    if (location) query.location = new RegExp(location, 'i');

    const complaints = await Complaint.find(query).sort({ createdAt: -1 }).populate('user', 'name email');
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createComplaint = async (req, res) => {
  try {
    const { name, email, title, description, category, location } = req.body;
    const complaint = await Complaint.create({
      user: req.user.id, name, email, title, description, category, location
    });
    res.status(201).json(complaint);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    
    const updatedComplaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedComplaint);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    await complaint.deleteOne();
    res.json({ message: 'Complaint removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getComplaints, createComplaint, updateComplaint, deleteComplaint };
