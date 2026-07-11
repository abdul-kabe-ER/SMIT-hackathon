import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function TechDashboard({ activeTab }) {
  const [issues, setIssues] = useState([]);
  const [assets, setAssets] = useState([]);
  const [notes, setNotes] = useState({});

  useEffect(() => {
    fetchTechData();
  }, [activeTab]);

  const fetchTechData = async () => {
    try {
      const [resIssues, resAssets] = await Promise.all([
        axios.get('http://localhost:5000/api/issues'),
        axios.get('http://localhost:5000/api/assets')
      ]);
      setIssues(resIssues.data);
      setAssets(resAssets.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateStatus = async (id, targetStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/issues/${id}/status`, {
        status: targetStatus,
        maintenanceNotes: notes[id] || 'Intervention event registered.'
      });
      alert(`Ticket updated state successfully to [${targetStatus}]`);
      fetchTechData();
    } catch (err) {
      console.error(err);
    }
  };

  const chartData = {
    labels: ['High/Critical Tasks Assigned', 'Low/Medium Tasks Assigned'],
    datasets: [{
      label: 'Operational Responsibility Factor',
      data: [issues.filter(i => i.priority === 'High' || i.priority === 'Critical').length, issues.filter(i => i.priority === 'Low' || i.priority === 'Medium').length],
      backgroundColor: ['#ffb703', '#219ebc']
    }]
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {activeTab === 'dashboard' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">Technician Core Control Queue</h2>
          <p className="text-slate-500 text-sm mb-6">Assigned structural issues routing registry matrix.</p>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm max-w-xl mb-6">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-4">Priority Workload Pressure Distribution Graph</h4>
            <Bar data={chartData} />
          </div>
        </div>
      )}

      {activeTab === 'assets' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-6">Infrastructure Systems Directory View</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {assets.map(a => (
              <div key={a._id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <span className="font-mono text-xs font-bold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded">{a.assetCode}</span>
                <h3 className="text-lg font-bold text-slate-800 mt-2">{a.name}</h3>
                <p className="text-slate-500 text-xs mt-1">Location: {a.location}</p>
                <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-xs text-slate-400">Current Health Map</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${a.status === 'Operational' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{a.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'issues' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-6">Active Task Issues Processing Hub</h2>
          <div className="space-y-4">
            {issues.map(iss => (
              <div key={iss._id} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-start space-x-4">
                  {iss.barcodeImage && iss.barcodeImage !== 'ROUTINE_TASK_AUTO_GEN' && (
                    <img src={iss.barcodeImage} alt="User barcode report upload profile proof" className="w-20 h-20 object-cover rounded-xl border border-slate-200" />
                  )}
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{iss.issueId}</span>
                      <span className="bg-amber-50 text-amber-700 text-xs font-bold px-2 py-0.5 rounded">{iss.priority} Priority</span>
                    </div>
                    <p className="text-slate-800 font-semibold mt-2">{iss.description}</p>
                    <p className="text-xs text-slate-400 mt-1">Target Asset Element: {iss.assetId?.name || 'Unknown Module Node'}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full md:w-auto">
                  <input 
                    type="text" placeholder="Log physical validation entry telemetry notes..." 
                    value={notes[iss._id] || ''} onChange={e => setNotes({...notes, [iss._id]: e.target.value})}
                    className="border p-2.5 rounded-xl text-xs outline-none w-full md:w-64 focus:ring-2 focus:ring-cyan-500"
                  />
                  <div className="flex gap-2 justify-end">
                    <button onClick={() => handleUpdateStatus(iss._id, 'Inspection Started')} className="px-3 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-700 transition">Inspect</button>
                    <button onClick={() => handleUpdateStatus(iss._id, 'Resolved')} className="px-3 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition">Mark Resolved</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'coverage' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">Field Coverage Operations Analytics</h2>
          <p className="text-slate-500 text-sm mb-6">Real-time breakdown of tasks categorized by operational priority weight configurations.</p>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm max-w-xl">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-4">Workload Distribution Framework</h4>
            <Bar data={chartData} />
          </div>
        </div>
      )}
    </div>
  );
}