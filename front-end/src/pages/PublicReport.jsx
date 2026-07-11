import React, { useState } from 'react';
import axios from 'axios';

export default function PublicReport() {
  const [form, setForm] = useState({ assetCode: '', description: '', priority: 'Medium', barcodeImage: '' });
  const [logMsg, setLogMsg] = useState('');

  const handleImageConversion = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, barcodeImage: reader.result }); // Converts data seamlessly into Base64 format mapping DB standards
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleFormSubmission = async (e) => {
    e.preventDefault();
    setLogMsg('');
    try {
      const res = await axios.post('http://localhost:5000/api/issues/report', form);
      setLogMsg(`Report recorded context frame index: ${res.data.issue.issueId}`);
      setForm({ assetCode: '', description: '', priority: 'Medium', barcodeImage: '' });
    } catch (err) {
      setLogMsg(err.response?.data?.message || 'Error executing facility report telemetry write event.');
    }
  };

  return (
    <div className="max-w-xl mx-auto my-12 p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
      <div className="mb-6">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">Report Facility Malfunction Incident</h2>
        <p className="text-slate-400 text-sm mt-0.5">Scan asset identity barcode parameters or input tracking metrics below.</p>
      </div>

      {logMsg && <div className="p-4 mb-4 bg-cyan-50 text-[#005f73] text-xs font-bold rounded-xl border border-cyan-100 text-center">{logMsg}</div>}

      <form onSubmit={handleFormSubmission} className="space-y-5">
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Asset Code Identity Tag</label>
          <input type="text" required placeholder="e.g. AC-SRV-02, PRN-04" value={form.assetCode} onChange={e => setForm({...form, assetCode: e.target.value})} className="w-full border p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50/50" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Issue Behavior Manifestation Details</label>
          <textarea rows="3" required placeholder="Describe mechanical or programmatic failure state observations precisely..." value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full border p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50/50" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Calculated Impact Urgency Priority</label>
          <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} className="w-full border p-3 rounded-xl text-sm bg-white outline-none focus:ring-2 focus:ring-cyan-500">
            <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Upload Scanned Barcode Proof Capture Image</label>
          <input type="file" accept="image/*" required onChange={handleImageConversion} className="w-full text-xs text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-cyan-50 file:text-[#005f73] hover:file:bg-cyan-100 cursor-pointer" />
        </div>
        <button type="submit" className="w-full bg-[#003049] text-white p-4 rounded-xl font-bold tracking-wide hover:bg-slate-800 transition shadow-lg pt-3.5 pb-3.5">
          Broadcast Issue Logging Telegram Data
        </button>
      </form>
    </div>
  );
}