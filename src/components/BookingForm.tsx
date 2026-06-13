'use client';

import React, { useState } from 'react';
import { useDb } from '../context/DbContext';
import { sendSMSNotification, getBookingConfirmationSMSBody } from '../lib/twilio';

interface BookingFormProps {
  onSuccessRedirect?: () => void;
  embedded?: boolean;
}

export default function BookingForm({ onSuccessRedirect, embedded = false }: BookingFormProps) {
  const { addBooking, business } = useDb();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    serviceType: 'AC Repair' as any,
    description: '',
    preferredDate: '',
    preferredTime: '08:00 AM - 12:00 PM',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState('');

  // Validate form fields
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    // Phone regex validation (minimum 10 digits check)
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.address.trim()) newErrors.address = 'Service address is required';
    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please select a preferred date';
    } else {
      const selected = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        newErrors.preferredDate = 'Appointment date cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // Create booking in database
      const booking = addBooking({
        serviceType: formData.serviceType,
        customerName: formData.name,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        customerAddress: formData.address,
        description: formData.description,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
      });

      // Simulate sending confirmation SMS via Twilio
      const bizName = business?.name || 'Apex Comfort HVAC';
      const smsBody = getBookingConfirmationSMSBody(
        bizName,
        formData.serviceType,
        formData.preferredDate,
        formData.preferredTime
      );
      await sendSMSNotification(formData.phone, smsBody);

      setCreatedBookingId(booking.id);
      setIsSuccess(true);

      if (onSuccessRedirect) {
        // Delay slightly for success visual feedback, then redirect
        setTimeout(() => {
          onSuccessRedirect();
        }, 1500);
      }
    } catch (err) {
      console.error('Failed to create booking:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = business?.servicesOffered || [
    'AC Repair',
    'Furnace Repair',
    'Tune-Up',
    'Installation Estimate',
    'Emergency Service'
  ];

  if (isSuccess && !onSuccessRedirect) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg mx-auto text-center border border-slate-100 animate-fadeIn">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Booking Requested!</h3>
        <p className="text-slate-600 mb-6">
          Your booking confirmation ID is <span className="font-semibold text-blue-600">#{createdBookingId}</span>. 
          An SMS reminder has been sent to {formData.phone}. The service team will review and confirm shortly.
        </p>
        <button
          onClick={() => {
            setIsSuccess(false);
            setFormData({
              name: '',
              phone: '',
              email: '',
              address: '',
              serviceType: 'AC Repair',
              description: '',
              preferredDate: '',
              preferredTime: '08:00 AM - 12:00 PM',
            });
          }}
          className="w-full bg-slate-900 text-white py-3 px-6 rounded-xl font-semibold hover:bg-slate-800 transition duration-200"
        >
          Book Another Service
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`bg-white rounded-2xl shadow-xl border border-slate-100 ${embedded ? 'p-6' : 'p-8 max-w-xl mx-auto'}`}>
      <h3 className="text-2xl font-bold text-slate-900 mb-2">Book HVAC Service Online</h3>
      <p className="text-slate-500 mb-6 text-sm">Fill in the fields below to request an inspection or estimate.</p>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Your Name *</label>
          <input
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-4 py-2.5 rounded-xl border ${errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Contact Info (Row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number *</label>
            <input
              type="tel"
              placeholder="(555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.phone ? 'border-red-500 bg-red-50/20' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address *</label>
            <input
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.email ? 'border-red-500 bg-red-50/20' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Service Address *</label>
          <input
            type="text"
            placeholder="123 Main St, City, ST"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className={`w-full px-4 py-2.5 rounded-xl border ${errors.address ? 'border-red-500 bg-red-50/20' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm`}
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        {/* Service Type Selection */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Service Needed *</label>
          <select
            value={formData.serviceType}
            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value as any })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm bg-white"
          >
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Issues Description */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Describe the Issue (Optional)</label>
          <textarea
            rows={3}
            placeholder="E.g. AC unit won't blow cold air, thermostat won't turn on..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm"
          />
        </div>

        {/* Schedule Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Preferred Date *</label>
            <input
              type="date"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.preferredDate ? 'border-red-500 bg-red-50/20' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm bg-white`}
            />
            {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Preferred Time Window *</label>
            <select
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 text-sm bg-white"
            >
              <option value="08:00 AM - 12:00 PM">Morning (8 AM - 12 PM)</option>
              <option value="12:00 PM - 04:00 PM">Afternoon (12 PM - 4 PM)</option>
              <option value="04:00 PM - 08:00 PM">Evening (4 PM - 8 PM)</option>
              <option value="24/7 Dispatch">Emergency Dispatch (24/7)</option>
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-blue-500/10 transition duration-200 flex items-center justify-center text-sm ${isSubmitting ? 'opacity-80 cursor-wait' : ''}`}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Submitting...
          </>
        ) : (
          'Submit Booking Request'
        )}
      </button>
    </form>
  );
}
