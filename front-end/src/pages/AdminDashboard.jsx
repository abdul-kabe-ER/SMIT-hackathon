import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import StatCard from '../components/StatCard';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AdminDashboard({ activeTab }) {
  const [assets, setAssets] = useState([]);
  const [issues, setIssues] = useState([]);
  const [techs, setTechs] = useState([]);

  // Asset Form State
  const [newAsset, setNewAsset] = useState({ assetCode: '', name: '', category: '', location: '', condition: 'Good' });
  // Task Scheduler State
  const [schedule, setSchedule] = useState({ assetId: '', assignedTechId: '', priority: 'Medium', description: '', scheduledDate: '' });
  // Tech Form State
  const [newTech, setNewTech] = useState({ name: '', specialty: '' });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      const [resAssets, resIssues, resTechs] = await Promise.all([
        axios.get('http://localhost:5000/api/assets'),
        axios.get('http://localhost:5000/api/issues'),
        axios.get('http://localhost:5000/api/technicians')
      ]);
      setAssets(resAssets.data);
      setIssues(resIssues.data);
      setTechs(resTechs.data);
    } catch (err) {
      console.error('Data retrieval anomaly detected:', err);
    }
  };

  const handleAddAsset = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/assets', newAsset);
    setNewAsset({ assetCode: '', name: '', category: '', location: '', condition: 'Good' });
    fetchData();
  };

  const handleDeleteAsset = async (id) => {
    if(confirm('Confirm disposal removal logs for this active asset node reference?')) {
      await axios.delete(`http://localhost:5000/api/assets/${id}`);
      fetchData();
    }
  };

  const handleCreateTech = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/technicians', newTech);
    setNewTech({ name: '', specialty: '' });
    fetchData();
  };

  const handleScheduleTask = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/issues/schedule', schedule);
    alert('Routine Operations Task Configured successfully');
    setSchedule({ assetId: '', assignedTechId: '', priority: 'Medium', description: '', scheduledDate: '' });
    fetchData();
  };

  // Metric Calculation Logic matching maintenance operational parameters
  const operationalCount = assets.filter(a => a.status === 'Operational').length;
  const maintenanceCount = assets.filter(a => a.status === 'Under Maintenance' || a.status === 'Issue Reported').length;

  const chartData = {
    labels: ['Operational Assets', 'Under Repair/Reported'],
    datasets: [{
      data: [operationalCount || 1, maintenanceCount || 0],
      backgroundColor: ['#2ec4b6', '#e71d36']
    }]
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {activeTab === 'dashboard' && (
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-black text-slate-800">Operational Summary Overview</h1>
            <p className="text-slate-500 text-sm">Real-time telemetry metric data from your infrastructure asset endpoints.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard label="Total Monitored Assets" value={assets.length} subtext="Global active footprint matrix inventory count." />
            <StatCard label="Operational Infrastructure" value={operationalCount} subtext="Healthy active running network components." color="text-emerald-600" />
            <StatCard label="Critical Degradation Issues" value={maintenanceCount} subtext="Currently flagged or requiring urgent triage." color="text-red-500" />
            <StatCard label="Active Tech Workforce" value={techs.length} subtext="Staff nodes handling incident logs." color="text-cyan-600" />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 max-w-md mx-auto flex flex-col items-center">
            <h3 className="text-sm font-bold text-slate-500 mb-4 self-start">Asset Status Health Distribution Chart</h3>
            <div className="w-64 h-64"><Doughnut data={chartData} /></div>
          </div>
        </div>
      )}

      {activeTab === 'assets' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-6">Asset Lifecycle Registry Table</h2>
          <form onSubmit={handleAddAsset} className="bg-white p-5 rounded-2xl border border-slate-100 grid grid-cols-5 gap-3 mb-6 items-end">
            <input type="text" placeholder="Asset Code (e.g. AC-01)" className="border p-2.5 rounded-xl text-sm outline-none" required value={newAsset.assetCode} onChange={e => setNewAsset({...newAsset, assetCode: e.target.value})} />
            <input type="text" placeholder="Asset Identifier Name" className="border p-2.5 rounded-xl text-sm outline-none" required value={newAsset.name} onChange={e => setNewAsset({...newAsset, name: e.target.value})} />
            <input type="text" placeholder="Category" className="border p-2.5 rounded-xl text-sm outline-none" required value={newAsset.category} onChange={e => setNewAsset({...newAsset, category: e.target.value})} />
            <input type="text" placeholder="Location Space" className="border p-2.5 rounded-xl text-sm outline-none" required value={newAsset.location} onChange={e => setNewAsset({...newAsset, location: e.target.value})} />
            <button type="submit" className="bg-[#005f73] text-white p-2.5 rounded-xl text-sm font-bold">Deploy Asset Node</button>
          </form>

          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-4">Barcode Profile Matrix Identity</th>
                  <th className="p-4">Identification Name</th>
                  <th className="p-4">Location Space</th>
                  <th className="p-4">Telemetry Status</th>
                  <th className="p-4 text-right">Operational Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-100">
                {assets.map(asset => (
                  <tr key={asset._id} className="hover:bg-slate-50/80">
                    <td className="p-4 flex items-center space-x-3">
                      <img src={asset.barcodeUrl} alt="barcode" className="h-10 border p-1 bg-white rounded" />
                      <span className="font-mono font-bold text-slate-700">{asset.assetCode}</span>
                    </td>
                    <td className="p-4 font-medium text-slate-800">{asset.name}</td>
                    <td className="p-4 text-slate-500">{asset.location}</td>
                    <td className="p-4"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${asset.status === 'Operational' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{asset.status}</span></td>
                    <td className="p-4 text-right"><button onClick={() => handleDeleteAsset(asset._id)} className="text-red-500 hover:underline text-xs font-bold">Purge File Entry</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'issues' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-6">Incident Ticket Registry Logs</h2>
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-4">Incident Log Node</th>
                  <th className="p-4">Target Asset</th>
                  <th className="p-4">Operational Status Profile</th>
                  <th className="p-4">Priority Gauge</th>
                  <th className="p-4">Assigned Personnel Node</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-100">
                {issues.map(iss => (
                  <tr key={iss._id}>
                    <td className="p-4 font-mono font-bold text-slate-700">{iss.issueId}</td>
                    <td className="p-4 font-medium text-slate-800">{iss.assetId?.name || 'Deleted Asset Node'}</td>
                    <td className="p-4"><span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold">{iss.status}</span></td>
                    <td className="p-4"><span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-xs font-semibold">{iss.priority}</span></td>
                    <td className="p-4 text-slate-500">{iss.assignedTech?.name || 'Unassigned / Public Inflow Queue'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'technicians' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-6">Active Technician Squad Operations</h2>
          <form onSubmit={handleCreateTech} className="bg-white p-5 rounded-2xl border border-slate-100 flex gap-4 mb-6 max-w-xl">
            <input type="text" placeholder="Technician Structural Name" className="border p-2.5 rounded-xl text-sm outline-none flex-1" required value={newTech.name} onChange={e => setNewTech({...newTech, name: e.target.value})} />
            <input type="text" placeholder="Domain Expertise (Specialty)" className="border p-2.5 rounded-xl text-sm outline-none flex-1" required value={newTech.specialty} onChange={e => setNewTech({...newTech, specialty: e.target.value})} />
            <button type="submit" className="bg-[#003049] text-white px-5 py-2.5 rounded-xl text-sm font-bold">Register Tech</button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {techs.map(tech => (
              <div key={tech._id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{tech.name}</h3>
                  <p className="text-xs text-cyan-600 font-medium tracking-wide mt-0.5">{tech.specialty}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">Active Task Matrix Nodes</span>
                  <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-xs font-black text-slate-700">{tech.activeTasksCount} Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-6">Scheduled Routine Maintenance Task Matrix Configuration</h2>
          <form onSubmit={handleScheduleTask} className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4 max-w-xl shadow-sm">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Select Core Asset Node Target</label>
              <select className="w-full border p-3 rounded-xl bg-white text-sm" required onChange={e => setSchedule({...schedule, assetId: e.target.value})}>
                <option value="">-- Choose Asset Profile --</option>
                {assets.map(a => <option key={a._id} value={a._id}>{a.name} ({a.assetCode})</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Assign Specialized Fleet Technician Node</label>
              <select className="w-full border p-3 rounded-xl bg-white text-sm" required onChange={e => setSchedule({...schedule, assignedTechId: e.target.value})}>
                <option value="">-- Choose Field Personnel Node --</option>
                {techs.map(t => <option key={t._id} value={t._id}>{t.name} - {t.specialty}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Priority Metric Gauge</label>
                <select className="w-full border p-3 rounded-xl bg-white text-sm" onChange={e => setSchedule({...schedule, priority: e.target.value})}>
                  <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Target Execution Log Date</label>
                <input type="date" className="w-full border p-3 rounded-xl text-sm" required onChange={e => setSchedule({...schedule, scheduledDate: e.target.value})} />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Operation Procedure Instructions</label>
              <textarea placeholder="Describe routine operational metrics parameters required..." className="w-full border p-3 rounded-xl text-sm outline-none" rows="3" required onChange={e => setSchedule({...schedule, description: e.target.value})} />
            </div>
            <button type="submit" className="w-full bg-[#005f73] text-white p-3.5 rounded-xl font-bold hover:bg-[#0a9396] transition">Deploy Scheduled Routing Ticket</button>
          </form>
        </div>
      )}
    </div>
  );
}