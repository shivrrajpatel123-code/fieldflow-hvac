'use client';

import React, { useState } from 'react';
import { useDb } from '../../../context/DbContext';

export default function TechniciansManagementPage() {
  const { technicians, addTechnician, updateTechnicianStatus } = useDb();

  // Add technician form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isOpen, setIsOpen] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Technician name is required';
    
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Phone must be at least 10 digits';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.trim() && !emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    addTechnician(name, phone, email);
    
    // Reset form
    setName('');
    setPhone('');
    setEmail('');
    setErrors({});
    setIsOpen(false);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Technician Directory</h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage field service technicians and toggle dispatch availability status.</p>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-md shadow-blue-500/10 transition flex items-center space-x-1"
        >
          <span>➕ Add Technician</span>
        </button>
      </div>

      {/* Technicians List */}
      {technicians.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm">
          <span className="text-5xl">🛠</span>
          <h3 className="font-bold text-slate-950 text-base mt-4">No Technicians Registered</h3>
          <p className="text-slate-500 text-xs mt-1">Add technicians to begin assigning field booking jobs.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicians.map((tech) => {
            const isActive = tech.status === 'active';
            return (
              <div
                key={tech.id}
                className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-900 text-sm truncate">{tech.name}</h3>
                    <span
                      className={`text-[9px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full border ${isActive ? 'bg-green-50 text-green-600 border-green-100' : 'bg-slate-50 text-slate-400 border-slate-100'}`}
                    >
                      {tech.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-500">
                    <div className="flex items-center space-x-1.5">
                      <span>📞</span>
                      <span>{tech.phone || 'No phone recorded'}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span>✉️</span>
                      <span className="truncate">{tech.email || 'No email recorded'}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Dispatch Availability</span>
                  <button
                    onClick={() => updateTechnicianStatus(tech.id, isActive ? 'inactive' : 'active')}
                    className={`font-semibold py-1 px-3 rounded-lg transition ${isActive ? 'bg-slate-100 text-red-500 hover:bg-slate-200' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                  >
                    {isActive ? 'Mark Inactive' : 'Set Active'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ADD TECHNICIAN MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-950">Add Service Technician</h3>
              <p className="text-slate-500 text-xs mt-0.5">Register a technician to begin allocating HVAC work.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Technician Name *</label>
                <input
                  type="text"
                  placeholder="Dave Miller"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/25 text-xs`}
                />
                {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Phone *</label>
                <input
                  type="tel"
                  placeholder="(555) 987-6541"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-2 border ${errors.phone ? 'border-red-500' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/25 text-xs`}
                />
                {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="dave@apex comfort.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-2 border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/25 text-xs`}
                />
                {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email}</p>}
              </div>

              <div className="flex gap-2 pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setErrors({});
                  }}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2.5 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl shadow-md transition"
                >
                  Add Technician
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
