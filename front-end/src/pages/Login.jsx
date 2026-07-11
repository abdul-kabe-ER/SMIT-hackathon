import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'User' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? 'register' : 'login';
    try {
      const res = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, form);
      if (!isRegister) {
        onLoginSuccess(res.data);
      } else {
        alert('Registration complete! Switching to login context.');
        setIsRegister(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication lifecycle event anomaly');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-2xl border border-slate-100">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">MaintainIQ</h2>
          <p className="text-slate-400 text-sm mt-1">Enterprise Facility Management Module</p>
        </div>

        {error && <div className="p-3 mb-4 bg-red-50 text-red-600 rounded-xl text-xs font-semibold text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Full Name</label>
              <input type="text" required className="w-full border p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-cyan-500" placeholder="John Doe" onChange={(e) => setForm({...form, name: e.target.value})} />
            </div>
          )}
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Email Address</label>
            <input type="email" required className="w-full border p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-cyan-500" placeholder="name@domain.com" onChange={(e) => setForm({...form, email: e.target.value})} />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Security Access Token (Password)</label>
            <input type="password" required className="w-full border p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-cyan-500" placeholder="••••••••" onChange={(e) => setForm({...form, password: e.target.value})} />
          </div>
          {isRegister && (
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">System Profile Target Node</label>
              <select className="w-full border p-3 rounded-xl text-sm outline-none bg-white" onChange={(e) => setForm({...form, role: e.target.value})}>
                <option value="User">User Account Profile</option>
                <option value="Technician">Squad Technician Node</option>
                <option value="Admin">System Administrator</option>
              </select>
            </div>
          )}
          <button type="submit" className="w-full bg-[#003049] text-white p-3.5 rounded-xl font-bold tracking-wide hover:bg-slate-800 transition shadow-lg mt-2">
            {isRegister ? 'Initialize Account' : 'Verify Credentials & Access'}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6 font-medium">
          {isRegister ? 'Already verified?' : 'New deployment system node?'} {' '}
          <button onClick={() => setIsRegister(!isRegister)} className="text-cyan-600 font-bold hover:underline">
            {isRegister ? 'Sign In' : 'Register Node Credentials'}
          </button>
        </p>
      </div>
    </div>
  );
}