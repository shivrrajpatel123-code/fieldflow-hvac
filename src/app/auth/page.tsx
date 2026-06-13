'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useDb } from '../../context/DbContext';

export default function AuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, signup, isAuthenticated } = useDb();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Onboarding parameters for signup
  const [bizName, setBizName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Set toggle state based on query parameter
  useEffect(() => {
    if (searchParams.get('signup') === 'true') {
      setIsSignUp(true);
    } else {
      setIsSignUp(false);
    }
  }, [searchParams]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (isSignUp) {
      if (!bizName.trim()) newErrors.bizName = 'Business name is required';
      if (!ownerName.trim()) newErrors.ownerName = 'Owner name is required';
      if (!phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (phone.replace(/\D/g, '').length < 10) {
        newErrors.phone = 'Please enter a valid 10-digit phone number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      if (isSignUp) {
        // Run Context sign up action, which logs in automatically
        signup(email, {
          name: bizName,
          ownerName: ownerName,
          phone: phone,
          serviceArea: 'Metro Region', // fallback default
          servicesOffered: ['AC Repair', 'Furnace Repair', 'Tune-Up', 'Installation Estimate', 'Emergency Service'],
          businessHours: {
            weekday: '08:00 AM - 05:00 PM',
            weekend: '09:00 AM - 02:00 PM'
          },
          notificationPreferences: {
            email: true,
            sms: true
          }
        });
        // Onboarding triggers immediately redirect to custom onboarding service settings
        router.push('/onboarding');
      } else {
        const success = login(email);
        if (success) {
          router.push('/dashboard');
        }
      }
    } catch (err) {
      console.error(err);
      setErrors({ form: 'Authentication failed. Please check your credentials.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-center py-12 px-6 sm:px-8 relative overflow-hidden">
      {/* Background glow decorators */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2 relative z-10">
        <Link href="/" className="inline-flex items-center space-x-2">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-md shadow-blue-500/20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-white">
            FieldFlow<span className="text-blue-500">HVAC</span>
          </span>
        </Link>
        <h2 className="text-3xl font-extrabold tracking-tight mt-6">
          {isSignUp ? 'Create your business account' : 'Sign in to your dashboard'}
        </h2>
        <p className="text-slate-400 text-sm">
          {isSignUp ? (
            <>
              Already have an account?{' '}
              <button onClick={() => setIsSignUp(false)} className="text-blue-400 hover:underline font-semibold focus:outline-none">
                Sign In
              </button>
            </>
          ) : (
            <>
              New to FieldFlow?{' '}
              <button onClick={() => setIsSignUp(true)} className="text-blue-400 hover:underline font-semibold focus:outline-none">
                Start 14-Day Free Trial
              </button>
            </>
          )}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-slate-950 border border-slate-800 py-8 px-6 sm:px-10 rounded-2xl shadow-2xl">
          {errors.form && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-3 text-xs mb-4">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <>
                {/* Business Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Business Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Apex Comfort HVAC"
                    value={bizName}
                    onChange={(e) => setBizName(e.target.value)}
                    className={`w-full bg-slate-900 border ${errors.bizName ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
                  />
                  {errors.bizName && <p className="text-red-500 text-[10px] mt-1">{errors.bizName}</p>}
                </div>

                {/* Owner Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Owner Name</label>
                  <input
                    type="text"
                    required
                    placeholder="James Apex"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className={`w-full bg-slate-900 border ${errors.ownerName ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
                  />
                  {errors.ownerName && <p className="text-red-500 text-[10px] mt-1">{errors.ownerName}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Business Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="(555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full bg-slate-900 border ${errors.phone ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
                  />
                  {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>}
                </div>
              </>
            )}

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                required
                placeholder="owner@yourbiz.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-slate-900 border ${errors.email ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
              />
              {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-slate-900 border ${errors.password ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500`}
              />
              {errors.password && <p className="text-red-500 text-[10px] mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-blue-500/10 transition duration-200 mt-6 flex items-center justify-center text-sm ${isSubmitting ? 'opacity-85 cursor-wait' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Authentication processing...
                </>
              ) : isSignUp ? (
                'Onboard Business'
              ) : (
                'Sign In to Dashboard'
              )}
            </button>
          </form>

          {/* Quick Demo Assist */}
          <div className="mt-6 border-t border-slate-800/80 pt-4 text-center">
            <button
              onClick={() => {
                setEmail('demo@fieldflow.hvac');
                setPassword('password123');
                login('demo@fieldflow.hvac');
                router.push('/dashboard');
              }}
              className="text-xs text-blue-500 hover:text-blue-400 font-semibold focus:outline-none inline-flex items-center space-x-1"
            >
              <span>🚀 Fast Lane: Login instantly with Demo account</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
