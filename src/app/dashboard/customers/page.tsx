'use client';

import React, { useState } from 'react';
import { useDb } from '../../../context/DbContext';
import Link from 'next/link';

export default function CustomersCRMPage() {
  const { customers, bookings } = useDb();
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering
  const filteredCustomers = customers.filter(c => {
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.address.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Customer CRM</h1>
        <p className="text-slate-500 text-xs mt-0.5">Track customer contact records, service history, and billing profiles.</p>
      </div>

      {/* Search Header */}
      <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search customers by name, phone, or address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/25 text-xs bg-slate-50"
          />
        </div>

        <div className="text-xs text-slate-400 font-medium hidden sm:block">
          Records found: <span className="font-bold text-slate-800">{filteredCustomers.length}</span>
        </div>
      </div>

      {/* CRM Grid / Table */}
      {filteredCustomers.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm">
          <span className="text-5xl">👥</span>
          <h3 className="font-bold text-slate-950 text-base mt-4">No Customer Files Found</h3>
          <p className="text-slate-500 text-xs mt-1">Submit booking requests from the landing page to register files.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                  <th className="px-6 py-4">Customer Name</th>
                  <th className="px-6 py-4">Phone Contact</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Address</th>
                  <th className="px-6 py-4 text-center">Jobs</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                {filteredCustomers.map((c) => {
                  const customerBookingsCount = bookings.filter(b => b.customerId === c.id).length;
                  return (
                    <tr key={c.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-4 font-bold text-slate-900">{c.name}</td>
                      <td className="px-6 py-4 font-medium">{c.phone}</td>
                      <td className="px-6 py-4 font-mono text-slate-500">{c.email}</td>
                      <td className="px-6 py-4 truncate max-w-[180px]">{c.address}</td>
                      <td className="px-6 py-4 text-center font-bold text-slate-800">{customerBookingsCount}</td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/dashboard/customers/${c.id}`}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-xl transition"
                        >
                          View History
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
