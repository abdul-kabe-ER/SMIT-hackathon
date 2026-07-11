import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import TechDashboard from './pages/TechDashboard';
import PublicReport from './pages/PublicReport';

export default function App() {
  // Hackathon Multi-View State Control
  const [currentView, setCurrentView] = useState('admin'); // Options: 'login', 'admin', 'tech', 'public'
  const [adminTab, setAdminTab] = useState('dashboard');
  const [techTab, setTechTab] = useState('dashboard');

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      
      {/* 🧭 HACKATHON EVALUATION VIEW SWITCHER */}
      <div className="bg-[#0f172a] text-white p-3 flex flex-wrap items-center justify-between border-b border-cyan-500/30 z-50 sticky top-0 shadow-md">
        <div className="flex items-center space-x-2">
          <span className="animate-pulse w-2 h-2 rounded-full bg-emerald-400"></span>
          <span className="text-xs font-black tracking-wider text-cyan-400 uppercase">MaintainIQ Live Triage Mode:</span>
        </div>
        <div className="flex items-center gap-1.5 mt-2 sm:mt-0">
          <button 
            onClick={() => setCurrentView('login')} 
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${currentView === 'login' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            🔒 Auth Screen
          </button>
          <button 
            onClick={() => setCurrentView('public')} 
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${currentView === 'public' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            📱 Public QR / Report Portal
          </button>
          <button 
            onClick={() => setCurrentView('admin')} 
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${currentView === 'admin' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            👑 Admin Console
          </button>
          <button 
            onClick={() => setCurrentView('tech')} 
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${currentView === 'tech' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            👨‍🔧 Tech Workspace
          </button>
        </div>
      </div>

      {/* 🖥️ DYNAMIC ROUTER RENDERING SEGMENT */}
      <div className="flex-1 flex min-h-0 w-full">
        
        {/* VIEW 1: LOGIN ENVIRONMENT */}
        {currentView === 'login' && (
          <div className="w-full">
            <Login onLoginSuccess={(user) => {
              if (user.role === 'Admin') setCurrentView('admin');
              else if (user.role === 'Technician') setCurrentView('tech');
              else setCurrentView('public');
            }} />
          </div>
        )}

        {/* VIEW 2: PUBLIC USER PORTAL */}
        {currentView === 'public' && (
          <div className="w-full pb-12">
            <div className="bg-[#003049] p-4 text-white flex justify-between items-center shadow-sm">
              <span className="text-sm font-bold tracking-tight">MaintainIQ Public Portal (End-User Node)</span>
              <span className="bg-red-500/20 text-red-300 text-[10px] font-bold px-2 py-0.5 rounded border border-red-500/30 font-mono">Simulated QR Target</span>
            </div>
            <PublicReport />
          </div>
        )}

        {/* VIEW 3: SYSTEM ADMINISTRATOR CONTROL FRAME */}
        {currentView === 'admin' && (
          <div className="flex w-full">
            {/* Embedded Admin Sidebar Navigation */}
            <div className="w-64 bg-[#003049] text-white p-5 flex flex-col justify-between flex-shrink-0 shadow-xl">
              <div>
                <div className="mb-8 border-b border-slate-700/50 pb-4">
                  <h1 className="text-xl font-black tracking-wider text-white">AssetCare</h1>
                  <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mt-0.5">Admin Workspace</p>
                </div>
                <nav className="space-y-1 text-xs font-bold">
                  {['dashboard', 'assets', 'issues', 'technicians', 'tasks'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setAdminTab(tab)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition ${adminTab === tab ? 'bg-[#005f73] text-cyan-200 border-l-4 border-cyan-400 shadow-inner' : 'hover:bg-slate-800 text-slate-300'}`}
                    >
                      {tab === 'dashboard' && '📊 Metrics Summary'}
                      {tab === 'assets' && '⚙️ Asset Infrastructure'}
                      {tab === 'issues' && '⚠️ Incident Center'}
                      {tab === 'technicians' && '👨‍🔧 Technician Coverage'}
                      {tab === 'tasks' && '📅 Operations Scheduler'}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
            {/* Admin Dynamic Panel */}
            <div className="flex-1 overflow-y-auto">
              <AdminDashboard activeTab={adminTab} />
            </div>
          </div>
        )}

        {/* VIEW 4: TECHNICIAN COMMAND CENTER */}
        {currentView === 'tech' && (
          <div className="flex w-full">
            {/* Embedded Tech Sidebar Navigation */}
            <div className="w-64 bg-[#002233] text-white p-5 flex flex-col justify-between flex-shrink-0 shadow-xl">
              <div>
                <div className="mb-8 border-b border-slate-800 pb-4">
                  <h1 className="text-xl font-black tracking-wider text-white">AssetCare</h1>
                  <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest mt-0.5">Field Tech Squad</p>
                </div>
                <nav className="space-y-1 text-xs font-bold">
                  {['dashboard', 'assets', 'issues', 'coverage'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setTechTab(tab)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition ${techTab === tab ? 'bg-amber-950 text-amber-300 border-l-4 border-amber-400 shadow-inner' : 'hover:bg-slate-800 text-slate-300'}`}
                    >
                      {tab === 'dashboard' && '📈 Load Distribution'}
                      {tab === 'assets' && '🔍 Systems Directory'}
                      {tab === 'issues' && '🛠️ Triage Processing Hub'}
                      {tab === 'coverage' && '📊 Coverage Profile'}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
            {/* Tech Dynamic Panel */}
            <div className="flex-1 overflow-y-auto">
              <TechDashboard activeTab={techTab} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}