const router = require('express').Router();
const Issue = require('../models/Issue');
const Asset = require('../models/Asset');

// Create user report with barcode image
router.post('/report', async (req, res) => {
  try {
    const { assetCode, description, priority, barcodeImage } = req.body;
    const asset = await Asset.findOne({ assetCode });
    if (!asset) return res.status(404).json({ message: 'Asset not found' });

    const issueId = `ISS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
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

    res.status(201).json({ message: 'Report submitted successfully!', issue: newIssue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update issue status (Resolve/Inspect)
router.put('/:id/status', async (req, res) => {
  try {
    const { status, maintenanceNotes } = req.body;
    const issue = await Issue.findByIdAndUpdate(
      req.params.id, 
      { status, maintenanceNotes }, 
      { new: true }
    ).populate('assetId');

    if (status === 'Resolved' && issue.assetId) {
      await Asset.findByIdAndUpdate(issue.assetId._id, { status: 'Operational' });
    }
    res.json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;