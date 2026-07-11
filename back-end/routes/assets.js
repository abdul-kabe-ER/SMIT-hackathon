const router = require('express').Router();
const Asset = require('../models/Asset');

// Get All Assets
router.get('/', async (req, res) => {
  try {
    const assets = await Asset.find();
    res.json(assets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add Asset
router.post('/', async (req, res) => {
  try {
    const { assetCode, name, category, location, condition } = req.body;
    const barcodeUrl = `https://bwipjs-api.metafloor.com/?bcid=code128&text=${assetCode}`;
    const newAsset = new Asset({ assetCode, name, category, location, condition, barcodeUrl });
    await newAsset.save();
    res.status(201).json(newAsset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Asset
router.delete('/:id', async (req, res) => {
  try {
    await Asset.findByIdAndDelete(req.params.id);
    res.json({ message: 'Asset deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;