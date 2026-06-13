'use client';

import React from 'react';
import { useDb } from '../../../../context/DbContext';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CustomerDetailPage({ params }: PageProps) {
  const resolvedParams = React.use(params);
  const customerId = resolvedParams.id;
  const { customers, bookings, technicians } = useDb();

  const customer = customers.find(c => c.id === customerId);
  const customerBookings = bookings
    .filter(b => b.customerId === customerId)
    .sort((a, b) => new Date(b.preferredDate).getTime() - new Date(a.preferredDate).getTime());

  if (!customer) {
    return (
      <div className="p-8 text-center max-w-xl mx-auto space-y-4">
        <span className="text-4xl">⚠️</span>
        <h2 className="text-xl font-bold text-slate-900">Customer Profile Not Found</h2>
        <p className="text-slate-500 text-xs">The requested CRM profile ID does not exist in the active directory.</p>
        <Link href="/dashboard/customers" className="inline-block text-blue-600 hover:underline text-sm font-semibold">
          &larr; Back to CRM List
        </Link>
      </div>
    );
  }

  // Calculate CRM Client Stats
  const completedJobs = customerBookings.filter(b => b.status === 'completed');
  const activeJobsCount = customerBookings.filter(b => b.status === 'pending' || b.status === 'confirmed').length;
  const totalSpend = completedJobs.reduce((sum, b) => sum + (b.revenue || 0), 0);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-5xl mx-auto w-full">
      {/* Back link */}
      <div>
        <Link href="/dashboard/customers" className="text-xs text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center space-x-1">
          <span>&larr;</span> <span>Back to Customer List</span>
        </Link>
      </div>

      {/* Main Profile Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Contact Info (Span 7) */}
        <div className="md:col-span-7 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">CRM Contact Profile</span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{customer.name}</h2>
            <p className="text-slate-400 text-[10px]">Registered on: {new Date(customer.createdAt).toLocaleDateString()}</p>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-3 text-xs text-slate-600">
            <div className="grid grid-cols-3 gap-2">
              <span className="font-semibold text-slate-400">Mobile Phone:</span>
              <span className="col-span-2 text-slate-900 font-medium">{customer.phone}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <span className="font-semibold text-slate-400">Email Address:</span>
              <span className="col-span-2 text-slate-900 font-mono">{customer.email}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <span className="font-semibold text-slate-400">Service Address:</span>
              <span className="col-span-2 text-slate-900">{customer.address}</span>
            </div>
          </div>
        </div>

        {/* Client Metrics (Span 5) */}
        <div className="md:col-span-5 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm grid grid-cols-2 gap-4">
          <div className="bg-slate-50 border border-slate-100/50 rounded-xl p-4 flex flex-col justify-between">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Invoiced</span>
            <div>
              <div className="text-lg font-black text-slate-900 mt-1">{formatCurrency(totalSpend)}</div>
              <p className="text-[9px] text-slate-400 mt-0.5">Across {completedJobs.length} finished jobs</p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100/50 rounded-xl p-4 flex flex-col justify-between">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Bookings</span>
            <div>
              <div className="text-lg font-black text-blue-600 mt-1">{activeJobsCount}</div>
              <p className="text-[9px] text-slate-400 mt-0.5">Currently on queue</p>
            </div>
          </div>
        </div>
      </div>

      {/* Booking History Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-slate-900 text-sm">Service & Booking History</h3>
        </div>

        {customerBookings.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-500 text-xs">This customer has no historical bookings records.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[9px] uppercase font-bold tracking-wider">
                  <th className="px-6 py-3">Booking ID</th>
                  <th className="px-6 py-3">Service Type</th>
                  <th className="px-6 py-3">Scheduled Date</th>
                  <th className="px-6 py-3">Assigned Tech</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                {customerBookings.map((b) => {
                  const tech = technicians.find(t => t.id === b.technicianId);
                  const statusColors = {
                    pending: 'bg-red-50 text-red-600 border-red-100',
                    confirmed: 'bg-blue-50 text-blue-600 border-blue-100',
                    completed: 'bg-green-50 text-green-600 border-green-100',
                    cancelled: 'bg-slate-50 text-slate-600 border-slate-100',
                  };

                  return (
                    <tr key={b.id} className="hover:bg-slate-50/40 transition">
                      <td className="px-6 py-4 font-mono font-bold text-slate-400">#{b.id}</td>
                      <td className="px-6 py-4 font-semibold text-slate-900">{b.serviceType}</td>
                      <td className="px-6 py-4">{b.preferredDate} ({b.preferredTime})</td>
                      <td className="px-6 py-4 font-medium text-slate-700">{tech ? tech.name : '—'}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${statusColors[b.status]}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-900">
                        {b.revenue ? formatCurrency(b.revenue) : '—'}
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
