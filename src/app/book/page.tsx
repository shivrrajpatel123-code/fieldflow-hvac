'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import BookingForm from '../../components/BookingForm';
import { useDb } from '../../context/DbContext';
import Link from 'next/link';

export default function PublicBookingPage() {
  const router = useRouter();
  const { business } = useDb();

  const bizName = business?.name || 'Apex Comfort HVAC';
  const bizPhone = business?.phone || '(555) 123-4567';
  const bizHours = business?.businessHours || {
    weekday: '08:00 AM - 05:00 PM',
    weekend: '09:00 AM - 02:00 PM'
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Branding header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-8 mb-8">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-xl text-white shadow-md shadow-blue-500/20">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              {bizName}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-slate-500 text-center sm:text-right">
            <div>
              <span className="font-semibold text-slate-700 block">Dispatch Line:</span>
              <a href={`tel:${bizPhone}`} className="text-blue-600 font-bold hover:underline">{bizPhone}</a>
            </div>
            <div className="h-px sm:h-8 w-full sm:w-px bg-slate-200"></div>
            <div>
              <span className="font-semibold text-slate-700 block">Hours:</span>
              <span>Mon-Fri: {bizHours.weekday}</span>
            </div>
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Booking Form */}
          <div className="lg:col-span-8">
            <BookingForm onSuccessRedirect={() => router.push('/book/confirm')} />
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xl space-y-4">
              <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Why Schedule Online?</h4>
              
              <div className="space-y-3.5 text-xs text-slate-600">
                <div className="flex items-start">
                  <span className="text-green-500 font-bold mr-2">✓</span>
                  <span>Instant Queue Placement: Online requests are pushed directly to technician dispatch feeds.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-500 font-bold mr-2">✓</span>
                  <span>SMS confirmation & scheduling updates sent right to your mobile.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-500 font-bold mr-2">✓</span>
                  <span>Flexible schedules: pick dates and hours that fit your timetable.</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100/50 p-6 rounded-2xl space-y-4">
              <h4 className="font-bold text-blue-900 text-sm">Need Emergency Service?</h4>
              <p className="text-xs text-blue-700 leading-relaxed">
                If your heating or cooling system is dead during extreme weather, select **Emergency Service** in the service options, or call our 24/7 dispatcher immediately at <a href={`tel:${bizPhone}`} className="font-bold underline">{bizPhone}</a>.
              </p>
            </div>

            <div className="text-center pt-2">
              <Link href="/" className="text-xs text-slate-400 hover:text-slate-600 underline">
                &larr; Back to FieldFlow HVAC Landing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
