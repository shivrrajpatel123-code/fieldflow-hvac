'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDb } from '../../context/DbContext';

export default function OnboardingPage() {
  const router = useRouter();
  const { business, onboardBusiness, isAuthenticated } = useDb();

  const [bizName, setBizName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceArea, setServiceArea] = useState('');
  const [servicesOffered, setServicesOffered] = useState<string[]>([]);
  const [weekdayHours, setWeekdayHours] = useState('08:00 AM - 05:00 PM');
  const [weekendHours, setWeekendHours] = useState('09:00 AM - 02:00 PM');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Default services catalog list for selections
  const defaultServices = [
    'AC Repair',
    'Furnace Repair',
    'Tune-Up',
    'Installation Estimate',
    'Emergency Service',
    'Duct Cleaning',
    'Heat Pump Service',
    'Thermostat Install'
  ];

  // Sync settings with current mock business profile
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth');
      return;
    }
    if (business) {
      setBizName(business.name || '');
      setOwnerName(business.ownerName || '');
      setPhone(business.phone || '');
      setServiceArea(business.serviceArea || 'Metro Service Region');
      setServicesOffered(business.servicesOffered || ['AC Repair', 'Furnace Repair', 'Tune-Up', 'Installation Estimate', 'Emergency Service']);
    }
  }, [business, isAuthenticated, router]);

  const toggleService = (service: string) => {
    if (servicesOffered.includes(service)) {
      setServicesOffered(servicesOffered.filter(s => s !== service));
    } else {
      setServicesOffered([...servicesOffered, service]);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!bizName.trim()) newErrors.bizName = 'Business name is required';
    if (!ownerName.trim()) newErrors.ownerName = 'Owner name is required';
    if (!phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Phone number must be at least 10 digits';
    }
    if (!serviceArea.trim()) newErrors.serviceArea = 'Service area coordinates are required';
    if (servicesOffered.length === 0) newErrors.services = 'Please select at least one service offered';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      onboardBusiness({
        name: bizName,
        ownerName,
        phone,
        serviceArea,
        servicesOffered,
        businessHours: {
          weekday: weekdayHours,
          weekend: weekendHours
        },
        notificationPreferences: {
          email: true,
          sms: true
        }
      });
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white py-12 px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-2xl mx-auto space-y-8 relative z-10">
        <div className="text-center space-y-2">
          <span className="text-blue-500 font-bold text-xs uppercase tracking-widest">Step 2 of 2: Setup Business</span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Onboard Your HVAC Operations</h2>
          <p className="text-slate-400 text-sm">Configure services, schedules, and active dispatch settings.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-6">
          {/* Section 1: Core Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-blue-400 border-b border-slate-800 pb-2">Business Profile</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Business Name</label>
                <input
                  type="text"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  className={`w-full bg-slate-900 border ${errors.bizName ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
                />
                {errors.bizName && <p className="text-red-500 text-[10px] mt-1">{errors.bizName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Owner / Manager Name</label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className={`w-full bg-slate-900 border ${errors.ownerName ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
                />
                {errors.ownerName && <p className="text-red-500 text-[10px] mt-1">{errors.ownerName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Dispatch Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full bg-slate-900 border ${errors.phone ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
                />
                {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Service Area Regions</label>
                <input
                  type="text"
                  placeholder="e.g. Metro Area, North Suburbs"
                  value={serviceArea}
                  onChange={(e) => setServiceArea(e.target.value)}
                  className={`w-full bg-slate-900 border ${errors.serviceArea ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
                />
                {errors.serviceArea && <p className="text-red-500 text-[10px] mt-1">{errors.serviceArea}</p>}
              </div>
            </div>
          </div>

          {/* Section 2: Services Offered */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-lg font-bold text-blue-400">Services Offered</h3>
              {errors.services && <span className="text-red-500 text-xs font-medium">{errors.services}</span>}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {defaultServices.map((service) => {
                const isSelected = servicesOffered.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => toggleService(service)}
                    className={`px-4 py-2.5 text-xs font-semibold rounded-xl border text-center transition ${isSelected ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/15' : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'}`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Operating Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-blue-400 border-b border-slate-800 pb-2">Business Hours</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Weekday (Mon-Fri)</label>
                <input
                  type="text"
                  value={weekdayHours}
                  onChange={(e) => setWeekdayHours(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Weekend (Sat-Sun)</label>
                <input
                  type="text"
                  value={weekendHours}
                  onChange={(e) => setWeekendHours(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/10 transition duration-200 mt-8 flex items-center justify-center text-sm ${isSubmitting ? 'opacity-80 cursor-wait' : ''}`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Saving Profile Settings...
              </>
            ) : (
              'Complete Onboarding & Enter Dashboard'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
