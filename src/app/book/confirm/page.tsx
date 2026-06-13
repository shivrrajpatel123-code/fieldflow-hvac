'use client';

import React from 'react';
import Link from 'next/link';
import { useDb } from '../../../context/DbContext';

export default function BookingConfirmationPage() {
  const { business } = useDb();
  
  const bizName = business?.name || 'Apex Comfort HVAC';
  const bizPhone = business?.phone || '(555) 123-4567';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center py-12 px-6">
      <div className="bg-white border border-slate-100 max-w-md w-full p-8 rounded-2xl shadow-xl text-center space-y-6">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-md">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900">Request Sent!</h2>
          <p className="text-slate-600 text-sm">
            Thank you for booking with <span className="font-semibold text-slate-800">{bizName}</span>.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-xs text-slate-500 leading-relaxed text-left space-y-2">
          <p className="font-semibold text-slate-700">What happens next?</p>
          <ol className="list-decimal pl-4 space-y-1">
            <li>We have sent a text message confirmation to your phone.</li>
            <li>Our dispatch office will review your preferred appointment slot.</li>
            <li>Once accepted, we will assign your technician and send you a confirmation text.</li>
          </ol>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-4">
          <p className="text-xs text-slate-400">
            Need to change or cancel? Call dispatch at{' '}
            <a href={`tel:${bizPhone}`} className="text-blue-600 font-bold hover:underline">
              {bizPhone}
            </a>
          </p>

          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="block w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl text-sm transition"
            >
              Back to Home
            </Link>
            <Link
              href="/book"
              className="block w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-2.5 rounded-xl text-sm transition"
            >
              Book Another Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
