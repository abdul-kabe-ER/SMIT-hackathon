const mongoose = require('mongoose');

const TechnicianSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  status: { type: String, enum: ['Available', 'On Assignment', 'OOF'], default: 'Available' },
  activeTasksCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Technician', TechnicianSchema);