'use client';

import React, { useState } from 'react';
import { useDb } from '../../../context/DbContext';
import { Booking } from '../../../lib/mockData';

export default function BookingsManagementPage() {
  const {
    bookings,
    technicians,
    updateBookingStatus,
    assignTechnician,
    rescheduleBooking,
    cancelBooking
  } = useDb();

  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals / Actions states
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('08:00 AM - 12:00 PM');
  
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [selectedTechId, setSelectedTechId] = useState('');

  const [isCompleteOpen, setIsCompleteOpen] = useState(false);
  const [jobRevenue, setJobRevenue] = useState('');

  // Filtering Logic
  const filteredBookings = bookings
    .filter(b => activeTab === 'all' ? true : b.status === activeTab)
    .filter(b => {
      const q = searchQuery.toLowerCase();
      return (
        b.customerName.toLowerCase().includes(q) ||
        b.serviceType.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.customerAddress.toLowerCase().includes(q)
      );
    });

  // Action Handlers
  const handleOpenReschedule = (booking: Booking) => {
    setSelectedBooking(booking);
    setRescheduleDate(booking.preferredDate);
    setRescheduleTime(booking.preferredTime);
    setIsRescheduleOpen(true);
  };

  const handleSaveReschedule = () => {
    if (!selectedBooking) return;
    rescheduleBooking(selectedBooking.id, rescheduleDate, rescheduleTime);
    setIsRescheduleOpen(false);
    setSelectedBooking(null);
  };

  const handleOpenAssign = (booking: Booking) => {
    setSelectedBooking(booking);
    setSelectedTechId(booking.technicianId || '');
    setIsAssignOpen(true);
  };

  const handleSaveAssign = () => {
    if (!selectedBooking || !selectedTechId) return;
    assignTechnician(selectedBooking.id, selectedTechId);
    setIsAssignOpen(false);
    setSelectedBooking(null);
  };

  const handleOpenComplete = (booking: Booking) => {
    setSelectedBooking(booking);
    // Suggest default values based on service type
    const baseRev = booking.serviceType === 'Emergency Service' ? '450' : booking.serviceType === 'Installation Estimate' ? '0' : '185';
    setJobRevenue(baseRev);
    setIsCompleteOpen(true);
  };

  const handleSaveComplete = () => {
    if (!selectedBooking) return;
    updateBookingStatus(selectedBooking.id, 'completed', parseFloat(jobRevenue) || 0);
    setIsCompleteOpen(false);
    setSelectedBooking(null);
  };

  const activeTechs = technicians.filter(t => t.status === 'active');

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Booking Management</h1>
        <p className="text-slate-500 text-xs mt-0.5">Manage schedules, accept requests, assign technicians, and close out finished jobs.</p>
      </div>

      {/* Tabs and Search Filters */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
        <div className="flex flex-wrap gap-1.5 border-b md:border-b-0 border-slate-100 pb-3 md:pb-0">
          {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((tab) => {
            const count = tab === 'all' ? bookings.length : bookings.filter(b => b.status === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl capitalize transition ${activeTab === tab ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search bookings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/25 text-xs bg-slate-50"
          />
        </div>
      </div>

      {/* Bookings List Cards */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm">
          <span className="text-5xl">📅</span>
          <h3 className="font-bold text-slate-950 text-base mt-4">No Bookings Found</h3>
          <p className="text-slate-500 text-xs mt-1">There are no bookings matching your current filter filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookings.map((booking) => {
            const assignedTech = technicians.find(t => t.id === booking.technicianId);
            const statusColors = {
              pending: 'bg-red-50 text-red-600 border-red-100',
              confirmed: 'bg-blue-50 text-blue-600 border-blue-100',
              completed: 'bg-green-50 text-green-600 border-green-100',
              cancelled: 'bg-slate-50 text-slate-600 border-slate-100',
            };

            return (
              <div key={booking.id} className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition">
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">#{booking.id}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColors[booking.status]}`}>
                      {booking.status}
                    </span>
                  </div>

                  {/* Customer Info */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{booking.customerName}</h3>
                    <p className="text-slate-500 text-xs">{booking.customerPhone}</p>
                    <p className="text-slate-500 text-xs">{booking.customerEmail}</p>
                  </div>

                  {/* Job Details */}
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 text-xs">
                    <div className="font-semibold text-slate-800 flex items-center space-x-1.5">
                      <span>⚙️</span>
                      <span>{booking.serviceType}</span>
                    </div>
                    <p className="text-slate-500 leading-relaxed italic">
                      "{booking.description || 'No issue description provided'}"
                    </p>
                    <div className="text-[10px] text-slate-400 border-t border-slate-200/60 pt-2 space-y-1">
                      <div>📍 {booking.customerAddress}</div>
                      <div>📅 {booking.preferredDate} ({booking.preferredTime})</div>
                    </div>
                  </div>

                  {/* Technician status badge */}
                  <div className="text-xs">
                    <span className="text-slate-400">Assigned Tech: </span>
                    {assignedTech ? (
                      <span className="font-semibold text-slate-800">{assignedTech.name}</span>
                    ) : (
                      <span className="text-red-500 font-medium">Unassigned</span>
                    )}
                  </div>
                </div>

                {/* Operations Buttons */}
                <div className="border-t border-slate-100 pt-4 mt-6 flex flex-wrap gap-2 text-xs">
                  {booking.status === 'pending' && (
                    <button
                      onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-xl shadow-md transition"
                    >
                      Accept Booking
                    </button>
                  )}

                  {booking.status === 'confirmed' && (
                    <button
                      onClick={() => handleOpenComplete(booking)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-3 rounded-xl shadow-md transition"
                    >
                      Mark Complete
                    </button>
                  )}

                  <button
                    onClick={() => handleOpenAssign(booking)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-3 rounded-xl transition"
                  >
                    Assign Tech
                  </button>

                  <button
                    onClick={() => handleOpenReschedule(booking)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-3 rounded-xl transition"
                    title="Reschedule"
                  >
                    Reschedule
                  </button>

                  {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to cancel this booking?')) {
                          cancelBooking(booking.id);
                        }
                      }}
                      className="text-red-500 hover:bg-red-50 border border-transparent hover:border-red-100 p-2 rounded-xl transition"
                      title="Cancel Booking"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 1. RESCHEDULE MODAL */}
      {isRescheduleOpen && selectedBooking && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">Reschedule Booking</h3>
            <p className="text-slate-500 text-xs">Update slot parameters for client {selectedBooking.customerName}</p>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Appointment Date</label>
                <input
                  type="date"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/25"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Time Slot Window</label>
                <select
                  value={rescheduleTime}
                  onChange={(e) => setRescheduleTime(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none bg-white"
                >
                  <option value="08:00 AM - 12:00 PM">Morning (8 AM - 12 PM)</option>
                  <option value="12:00 PM - 04:00 PM">Afternoon (12 PM - 4 PM)</option>
                  <option value="04:00 PM - 08:00 PM">Evening (4 PM - 8 PM)</option>
                  <option value="24/7 Dispatch">Emergency Dispatch</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-2 text-xs">
              <button
                onClick={() => setIsRescheduleOpen(false)}
                className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={handleSaveReschedule}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl shadow-md"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. ASSIGN TECHNICIAN MODAL */}
      {isAssignOpen && selectedBooking && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">Assign Dispatch Tech</h3>
            <p className="text-slate-500 text-xs">Select technician to route this job to.</p>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Technician Name</label>
              <select
                value={selectedTechId}
                onChange={(e) => setSelectedTechId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none bg-white"
              >
                <option value="">-- Choose Active Tech --</option>
                {activeTechs.map((tech) => (
                  <option key={tech.id} value={tech.id}>
                    {tech.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2 pt-2 text-xs">
              <button
                onClick={() => setIsAssignOpen(false)}
                className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={handleSaveAssign}
                disabled={!selectedTechId}
                className={`flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl shadow-md ${!selectedTechId ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MARK JOB COMPLETE MODAL */}
      {isCompleteOpen && selectedBooking && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">Mark Job Completed</h3>
            <p className="text-slate-500 text-xs">
              Confirm that {selectedBooking.customerName}'s service is fully finished. Provide invoice revenue details below.
            </p>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Revenue Invoice ($)</label>
              <input
                type="number"
                placeholder="185.00"
                value={jobRevenue}
                onChange={(e) => setJobRevenue(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-green-500/25 font-semibold"
              />
            </div>

            <div className="flex gap-2 pt-2 text-xs">
              <button
                onClick={() => setIsCompleteOpen(false)}
                className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={handleSaveComplete}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl shadow-md"
              >
                Confirm Completion
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
