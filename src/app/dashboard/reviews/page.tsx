'use client';

import React, { useState } from 'react';
import { useDb } from '../../../context/DbContext';
import { sendSMSNotification, getReviewSMSBody } from '../../../lib/twilio';

export default function ReviewAutomationPage() {
  const { bookings, reviewRequests, sendReviewRequest, business } = useDb();
  const [sendingId, setSendingId] = useState<string | null>(null);

  // Total Completed Jobs
  const completedBookings = bookings.filter(b => b.status === 'completed');

  // Send request trigger handler
  const handleSendRequest = async (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    setSendingId(bookingId);
    
    try {
      // Draft custom SMS body
      const bizName = business?.name || 'Apex Comfort HVAC';
      const smsBody = getReviewSMSBody(bizName, booking.customerName, booking.id);
      
      // Simulate SMS Dispatch
      await sendSMSNotification(booking.customerPhone, smsBody);
      
      // Update local storage review request status
      sendReviewRequest(bookingId);
    } catch (err) {
      console.error(err);
    } finally {
      setSendingId(null);
    }
  };

  // Metrics
  const totalSent = reviewRequests.filter(r => r.status === 'sent').length;
  const totalPending = reviewRequests.filter(r => r.status === 'pending').length;

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Review Automation</h1>
        <p className="text-slate-500 text-xs mt-0.5">Send automated Google review links via Twilio SMS once service calls are closed.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Completed Jobs</span>
          <div className="text-xl md:text-2xl font-black text-slate-900 mt-1">{completedBookings.length}</div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Requests Dispatched</span>
          <div className="text-xl md:text-2xl font-black text-blue-600 mt-1">{totalSent}</div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Pending Invitations</span>
          <div className="text-xl md:text-2xl font-black text-slate-500 mt-1">{totalPending}</div>
        </div>
      </div>

      {/* Completed Jobs Review Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-slate-900 text-sm">Send Review Links</h3>
        </div>

        {completedBookings.length === 0 ? (
          <div className="p-10 text-center">
            <span className="text-4xl">⭐</span>
            <h4 className="font-bold text-slate-900 text-sm mt-3">No Completed Jobs Yet</h4>
            <p className="text-slate-500 text-xs mt-1">Mark pending or confirmed bookings as completed to trigger review invitations.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[9px] uppercase font-bold tracking-wider">
                  <th className="px-6 py-3">Booking ID</th>
                  <th className="px-6 py-3">Customer Name</th>
                  <th className="px-6 py-3">Customer Phone</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                {completedBookings.map((b) => {
                  const revReq = reviewRequests.find(r => r.bookingId === b.id);
                  const isSent = revReq?.status === 'sent';
                  const isProcessing = sendingId === b.id;

                  return (
                    <tr key={b.id} className="hover:bg-slate-50/40 transition">
                      <td className="px-6 py-4 font-mono text-slate-400">#{b.id}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">{b.customerName}</td>
                      <td className="px-6 py-4 font-medium">{b.customerPhone}</td>
                      <td className="px-6 py-4">
                        {isSent ? (
                          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                            Sent ✓
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                            Pending Invite
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleSendRequest(b.id)}
                          disabled={isSent || isProcessing}
                          className={`font-semibold py-1.5 px-3 rounded-xl transition text-xs ${isSent ? 'bg-slate-50 text-slate-400 cursor-not-allowed border border-slate-200' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/10'}`}
                        >
                          {isProcessing ? (
                            <span className="flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                              <span>Sending...</span>
                            </span>
                          ) : isSent ? (
                            'Resend Review Request'
                          ) : (
                            'Send Review Request'
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
