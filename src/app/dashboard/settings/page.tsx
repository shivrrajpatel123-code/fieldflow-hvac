'use client';

import React, { useState, useEffect } from 'react';
import { useDb } from '../../../context/DbContext';
import { createCheckoutSession } from '../../../lib/stripe';

export default function SettingsPage() {
  const { business, updateBusiness } = useDb();

  const [name, setName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceArea, setServiceArea] = useState('');
  const [weekdayHours, setWeekdayHours] = useState('');
  const [weekendHours, setWeekendHours] = useState('');
  const [servicesOffered, setServicesOffered] = useState<string[]>([]);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(true);

  const [isSaving, setIsSaving] = useState(false);
  const [isStripeLinking, setIsStripeLinking] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  // Sync state with Context Business profile
  useEffect(() => {
    if (business) {
      setName(business.name || '');
      setOwnerName(business.ownerName || '');
      setPhone(business.phone || '');
      setEmail(business.email || '');
      setServiceArea(business.serviceArea || '');
      setWeekdayHours(business.businessHours?.weekday || '08:00 AM - 05:00 PM');
      setWeekendHours(business.businessHours?.weekend || '09:00 AM - 02:00 PM');
      setServicesOffered(business.servicesOffered || []);
      setEmailNotif(business.notificationPreferences?.email ?? true);
      setSmsNotif(business.notificationPreferences?.sms ?? true);
    }
  }, [business]);

  const defaultServicesList = [
    'AC Repair',
    'Furnace Repair',
    'Tune-Up',
    'Installation Estimate',
    'Emergency Service',
    'Duct Cleaning',
    'Heat Pump Service',
    'Thermostat Install'
  ];

  const handleServiceToggle = (service: string) => {
    if (servicesOffered.includes(service)) {
      setServicesOffered(servicesOffered.filter(s => s !== service));
    } else {
      setServicesOffered([...servicesOffered, service]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    updateBusiness({
      name,
      ownerName,
      phone,
      email,
      serviceArea,
      businessHours: {
        weekday: weekdayHours,
        weekend: weekendHours
      },
      servicesOffered,
      notificationPreferences: {
        email: emailNotif,
        sms: smsNotif
      }
    });

    setIsSaving(false);
    setShowSuccessAlert(true);
    setTimeout(() => setShowSuccessAlert(false), 3000);
  };

  const handleConnectStripe = async () => {
    setIsStripeLinking(true);
    try {
      // Mock Stripe Checkout redirect
      const session = await createCheckoutSession(
        { name: 'FieldFlow Pro SaaS Subscription', amount: 19900, quantity: 1 },
        'http://localhost:3000/dashboard/settings',
        'http://localhost:3000/dashboard/settings'
      );
      
      // Open in same tab or alert redirect
      alert(`Stripe integration sandbox: redirecting client to Stripe checkout session ${session.id}. Real payment can be finalized here in production.`);
      window.location.href = session.url;
    } catch (err) {
      console.error(err);
    } finally {
      setIsStripeLinking(false);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-4xl mx-auto w-full">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Business Settings</h1>
        <p className="text-slate-500 text-xs mt-0.5">Edit company parameters, service catalogs, hours, and billing connections.</p>
      </div>

      {showSuccessAlert && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-xs font-semibold animate-fadeIn">
          ✓ Settings saved successfully! Local database updated.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Card 1: Company details */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Business Profile</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Company Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Owner Name</label>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block text-slate-500 font-semibold mb-1">Service Area Coverage</label>
            <input
              type="text"
              value={serviceArea}
              onChange={(e) => setServiceArea(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
        </div>

        {/* Card 2: Business Hours */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Business Hours</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Weekday Hours (Mon-Fri)</label>
              <input
                type="text"
                value={weekdayHours}
                onChange={(e) => setWeekdayHours(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Weekend Hours (Sat-Sun)</label>
              <input
                type="text"
                value={weekendHours}
                onChange={(e) => setWeekendHours(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
              />
            </div>
          </div>
        </div>

        {/* Card 3: Services Offered Checklists */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Services Catalog</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {defaultServicesList.map((service) => {
              const isSelected = servicesOffered.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => handleServiceToggle(service)}
                  className={`px-3 py-2 text-xs font-bold rounded-xl border text-center transition ${isSelected ? 'bg-blue-600 border-blue-500 text-white shadow-md' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'}`}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card 4: Notification preferences */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Notification Preferences</h3>
          
          <div className="space-y-3 text-xs">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="emailNotif"
                checked={emailNotif}
                onChange={(e) => setEmailNotif(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-slate-350 rounded focus:ring-blue-500/20"
              />
              <label htmlFor="emailNotif" className="font-semibold text-slate-700">Email alerts (receive email copy of new booking requests)</label>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="smsNotif"
                checked={smsNotif}
                onChange={(e) => setSmsNotif(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-slate-350 rounded focus:ring-blue-500/20"
              />
              <label htmlFor="smsNotif" className="font-semibold text-slate-700">SMS alerts (receive Twilio notifications of client booking submissions)</label>
            </div>
          </div>
        </div>

        {/* Card 5: Stripe connection settings */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 font-mono">Stripe Integration</h3>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <div className="space-y-1">
              <p className="font-bold text-slate-800">Subscription Status</p>
              <p className="text-slate-500 leading-relaxed max-w-md">
                Connect Stripe to invoice completed jobs online and accept secure customer deposits.
              </p>
            </div>

            <button
              type="button"
              onClick={handleConnectStripe}
              disabled={isStripeLinking}
              className="bg-[#635BFF] hover:bg-[#5249E3] text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition flex-shrink-0"
            >
              {isStripeLinking ? 'Connecting...' : 'Connect with Stripe'}
            </button>
          </div>
        </div>

        {/* Action Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className={`bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-500/10 text-xs transition ${isSaving ? 'opacity-80' : ''}`}
          >
            {isSaving ? 'Saving Settings...' : 'Save Configuration Changes'}
          </button>
        </div>

      </form>
    </div>
  );
}
