const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema({
  assetCode: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['Operational', 'Issue Reported', 'Under Inspection', 'Under Maintenance', 'Out of Service'], 
    default: 'Operational' 
  },
  condition: { type: String, enum: ['Excellent', 'Good', 'Fair', 'Poor'], default: 'Good' },
  barcodeUrl: { type: String } // String value representing barcode translation/image
}, { timestamps: true });

module.exports = mongoose.model('Asset', AssetSchema);