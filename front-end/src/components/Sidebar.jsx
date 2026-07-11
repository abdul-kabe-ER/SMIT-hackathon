import React, { useState } from 'react';
import { LayoutDashboard, Package, AlertTriangle, Users, Calendar, LogOut } from 'lucide-react';
import AdminDashboard from '../pages/AdminDashboard';
import TechDashboard from '../pages/TechDashboard';

export default function Sidebar({ role, onLogout }) {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const adminTabs = [
    { id: 'dashboard', label: 'Maintenance Dashboard', icon: LayoutDashboard },
    { id: 'assets', label: 'Asset Management', icon: Package },
    { id: 'issues', label: 'Incident Ticket Center', icon: AlertTriangle },
    { id: 'technicians', label: 'Technician Squad', icon: Users },
    { id: 'tasks', label: 'Task Scheduler Queue', icon: Calendar },
  ];

  const techTabs = [
    { id: 'dashboard', label: 'Dashboard Queue', icon: LayoutDashboard },
    { id: 'assets', label: 'Assets Directory', icon: Package },
    { id: 'issues', label: 'Issues Resolution', icon: AlertTriangle },
    { id: 'coverage', label: 'Coverage Analytics', icon: Users },
  ];

  const activeTabsList = role === 'Admin' ? adminTabs : techTabs;

  return (
    <div className="flex w-full">
      {/* Structural Sidebar Panel View Grid Container */}
      <div className="w-64 bg-[#003049] text-white min-h-screen p-5 flex flex-col justify-between flex-shrink-0 shadow-xl">
        <div>
          <div className="mb-8 border-b border-slate-700/50 pb-4">
            <h1 className="text-2xl font-black tracking-wider text-white">AssetCare</h1>
            <p className="text-xs text-cyan-400 font-semibold uppercase mt-1 tracking-widest">{role} Portal</p>
          </div>
          <nav className="space-y-1">
            {activeTabsList.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                    currentTab === tab.id 
                      ? 'bg-[#005f73] text-cyan-200 shadow-inner border-l-4 border-cyan-400' 
                      : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <Icon size={18} className={currentTab === tab.id ? 'text-cyan-300' : 'text-slate-400'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <button 
          onClick={onLogout} 
          className="flex items-center space-x-3 text-red-400 hover:bg-red-950/30 hover:text-red-300 px-4 py-3 rounded-xl transition w-full text-left text-sm font-medium"
        >
          <LogOut size={18} />
          <span>Exit System</span>
        </button>
      </div>

      {/* Main Container Core View Switcher Router Wrapper */}
      <div className="flex-1 min-w-0 overflow-y-auto">
        {role === 'Admin' ? (
          <AdminDashboard activeTab={currentTab} />
        ) : (
          <TechDashboard activeTab={currentTab} />
        )}
      </div>
    </div>
  );
}