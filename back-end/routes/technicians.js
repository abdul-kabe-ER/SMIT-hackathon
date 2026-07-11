const router = require('express').Router();
const Technician = require('../models/Technician');

// Get All Technicians
router.get('/', async (req, res) => {
  try {
    const techs = await Technician.find().populate('userId');
    res.json(techs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add Technician Profile
router.post('/', async (req, res) => {
  try {
    const { name, specialty } = req.body;
    const newTech = new Technician({ name, specialty });
    await newTech.save();
    res.status(201).json(newTech);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;