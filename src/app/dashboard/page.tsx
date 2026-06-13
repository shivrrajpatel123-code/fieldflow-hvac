'use client';

import React from 'react';
import { useDb } from '../../context/DbContext';
import Link from 'next/link';

export default function DashboardOverviewPage() {
  const { bookings, customers, business } = useDb();

  // Metrics Calculations
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
  const completedJobs = bookings.filter(b => b.status === 'completed').length;
  
  const totalRevenue = bookings
    .filter(b => b.status === 'completed' && b.revenue)
    .reduce((sum, b) => sum + (b.revenue || 0), 0);

  // Sorting upcoming jobs (confirmed or pending, closest dates first)
  const upcomingJobs = bookings
    .filter(b => b.status === 'confirmed' || b.status === 'pending')
    .sort((a, b) => new Date(a.preferredDate).getTime() - new Date(b.preferredDate).getTime())
    .slice(0, 5);

  // Recent customers (CRM list limit 5)
  const recentCustomers = [...customers]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
      {/* Top Banner Greetings */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Welcome back, <span className="font-semibold">{business?.ownerName || 'James Apex'}</span>. Here is how {business?.name || 'Apex Comfort HVAC'} is performing.
          </p>
        </div>
        
        {/* Quick booking link triggers */}
        <Link
          href="/book"
          target="_blank"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl text-xs shadow-md shadow-blue-500/10 transition inline-flex items-center space-x-1.5"
        >
          <span>🔗 Open Booking Widget</span>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </Link>
      </div>

      {/* 4 Cards Grid - KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* Stat 1: Revenue */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2 relative overflow-hidden">
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Revenue</div>
          <div className="text-xl md:text-2xl font-black text-slate-900">{formatCurrency(totalRevenue)}</div>
          <div className="text-[10px] text-green-600 font-semibold flex items-center space-x-0.5">
            <span>▲ +18.4%</span> <span className="text-slate-400 font-normal">vs last month</span>
          </div>
          <div className="absolute top-4 right-4 text-2xl opacity-10 pointer-events-none">💰</div>
        </div>

        {/* Stat 2: Total Bookings */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2 relative overflow-hidden">
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Bookings</div>
          <div className="text-xl md:text-2xl font-black text-slate-900">{totalBookings}</div>
          <div className="text-[10px] text-slate-500">
            Completed: <span className="font-semibold text-slate-800">{completedJobs}</span>
          </div>
          <div className="absolute top-4 right-4 text-2xl opacity-10 pointer-events-none">📅</div>
        </div>

        {/* Stat 3: Confirmed */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2 relative overflow-hidden">
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Confirmed Jobs</div>
          <div className="text-xl md:text-2xl font-black text-slate-900">{confirmedBookings}</div>
          <div className="text-[10px] text-blue-600 font-semibold">
            Ready to dispatch
          </div>
          <div className="absolute top-4 right-4 text-2xl opacity-10 pointer-events-none">🛠</div>
        </div>

        {/* Stat 4: Pending */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2 relative overflow-hidden">
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Pending Bookings</div>
          <div className="text-xl md:text-2xl font-black text-red-600">{pendingBookings}</div>
          <div className="text-[10px] text-red-500 font-semibold">
            Needs operator review
          </div>
          <div className="absolute top-4 right-4 text-2xl opacity-10 pointer-events-none">🚨</div>
        </div>
      </div>

      {/* Main Grid: Left column (Upcoming Appointments), Right column (Recent CRM Customers) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Column 1: Upcoming Appointments (Span 7) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm">Upcoming Appointments Schedule</h3>
            <Link href="/dashboard/bookings" className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
              View All Bookings &rarr;
            </Link>
          </div>

          <div className="p-5">
            {upcomingJobs.length === 0 ? (
              <div className="text-center py-10">
                <span className="text-4xl">📭</span>
                <h4 className="font-bold text-slate-900 text-sm mt-3">No Active Bookings</h4>
                <p className="text-slate-500 text-xs mt-1">Customers booking from your public widget will populate here.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 -my-3">
                {upcomingJobs.map((booking) => {
                  const statusColors = {
                    pending: 'bg-red-50 text-red-600 border-red-100',
                    confirmed: 'bg-blue-50 text-blue-600 border-blue-100',
                    completed: 'bg-green-50 text-green-600 border-green-100',
                    cancelled: 'bg-slate-50 text-slate-600 border-slate-100',
                  };

                  return (
                    <div key={booking.id} className="py-4 flex items-center justify-between gap-4">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-slate-900 text-sm">{booking.customerName}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColors[booking.status]}`}>
                            {booking.status}
                          </span>
                        </div>
                        <p className="text-slate-500 text-xs truncate max-w-[280px]">
                          🔧 {booking.serviceType} &bull; 📍 {booking.customerAddress}
                        </p>
                        <p className="text-slate-400 text-[10px]">
                          📅 {booking.preferredDate} ({booking.preferredTime})
                        </p>
                      </div>

                      <Link
                        href="/dashboard/bookings"
                        className="flex-shrink-0 text-xs border border-slate-200 hover:bg-slate-50 text-slate-700 px-3.5 py-1.5 rounded-xl font-semibold transition"
                      >
                        Manage
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Recent Customers (Span 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm">Recent CRM Profiles</h3>
            <Link href="/dashboard/customers" className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
              View CRM Database &rarr;
            </Link>
          </div>

          <div className="p-5">
            {recentCustomers.length === 0 ? (
              <div className="text-center py-10">
                <span className="text-4xl">👥</span>
                <h4 className="font-bold text-slate-900 text-sm mt-3">No Customer Profiles</h4>
                <p className="text-slate-500 text-xs mt-1">Accounts will automatically register when services are booked.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 -my-3">
                {recentCustomers.map((c) => (
                  <div key={c.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate">{c.name}</h4>
                      <p className="text-slate-500 text-xs truncate">{c.phone}</p>
                      <p className="text-slate-400 text-[10px] truncate">{c.email}</p>
                    </div>

                    <Link
                      href={`/dashboard/customers/${c.id}`}
                      className="flex-shrink-0 text-[10px] text-blue-600 hover:text-blue-800 font-bold tracking-wide uppercase hover:underline"
                    >
                      History &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
