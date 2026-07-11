const router = require('express').Router();
const Issue = require('../models/Issue');
const Asset = require('../models/Asset');
const Technician = require('../models/Technician');

// Create/File Issue report from User Page
router.post('/report', async (req, res) => {
  try {
    const { assetCode, description, priority, barcodeImage } = req.body;
    const asset = await Asset.findOne({ assetCode });
    if (!asset) return res.status(404).json({ message: 'Asset profile not found for code provided.' });

    const issueId = `ISS-${Math.floor(100000 + Math.random() * 900000)}`;
    const newIssue = new Issue({
      issueId,
      assetId: asset._id,
      description,
      priority,
      barcodeImage
    });

    await newIssue.save();
    asset.status = 'Issue Reported';
    await asset.save();
    res.status(201).json({ message: 'Report created successfully!', issue: newIssue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Issues
router.get('/', async (req, res) => {
  try {
    const issues = await Issue.find().populate('assetId').populate('assignedTech');
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update status/Resolve issue
router.put('/:id/status', async (req, res) => {
  try {
    const { status, maintenanceNotes } = req.body;
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    issue.status = status;
    if (maintenanceNotes) issue.maintenanceNotes = maintenanceNotes;
    await issue.save();

    if (status === 'Resolved') {
      await Asset.findByIdAndUpdate(issue.assetId, { status: 'Operational' });
      if (issue.assignedTech) {
        await Technician.findByIdAndUpdate(issue.assignedTech, { $inc: { activeTasksCount: -1 } });
      }
    }
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Routine Task Schedule Assignment
router.post('/schedule', async (req, res) => {
  try {
    const { assetId, assignedTechId, priority, description, scheduledDate } = req.body;
    const issueId = `SCH-${Math.floor(100000 + Math.random() * 900000)}`;
    
    const newSchedule = new Issue({
      issueId,
      assetId,
      assignedTech: assignedTechId,
      priority,
      description,
      status: 'Assigned',
      scheduledDate,
      barcodeImage: 'ROUTINE_TASK_AUTO_GEN'
    });

    await newSchedule.save();
    await Technician.findByIdAndUpdate(assignedTechId, { $inc: { activeTasksCount: 1 } });
    await Asset.findByIdAndUpdate(assetId, { status: 'Under Maintenance' });

    res.status(201).json(newSchedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;