'use client';

import React from 'react';
import Link from 'next/link';
import BookingForm from '../components/BookingForm';

export default function LandingPage() {
  return (
    <div className="bg-slate-900 text-white min-h-screen selection:bg-blue-500 selection:text-white">
      {/* Header/Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-xl text-white shadow-md shadow-blue-500/20">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white">
              FieldFlow<span className="text-blue-500">HVAC</span>
            </span>
          </div>

          <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
            <a href="#problem" className="hover:text-blue-400 transition">The Problem</a>
            <a href="#features" className="hover:text-blue-400 transition">Features</a>
            <a href="#how-it-works" className="hover:text-blue-400 transition">How It Works</a>
            <a href="#pricing" className="hover:text-blue-400 transition">Pricing</a>
            <a href="#demo" className="hover:text-blue-400 transition">Interactive Demo</a>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/auth" className="text-slate-300 hover:text-white text-sm font-medium transition">
              Sign In
            </Link>
            <Link
              href="/auth?signup=true"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/20 transition"
            >
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-72 h-72 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-400 tracking-wider uppercase">
              ⚡ 24/7 AI-Powered Booking & Dispatch
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Turn missed HVAC calls <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                into booked jobs
              </span>
            </h1>
            <p className="text-lg text-slate-300 max-w-xl">
              62% of calls to HVAC companies go unanswered. FieldFlow captures leads 24/7 using AI receptionists, offers online booking, schedules technicians, and requests reviews—automatically.
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <Link
                href="/auth?signup=true"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-base font-bold shadow-xl shadow-blue-500/20 text-center transition transform hover:-translate-y-0.5"
              >
                Start Free 14-Day Trial
              </Link>
              <a
                href="#demo"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-xl text-base font-bold text-center transition"
              >
                Try Booking Demo
              </a>
            </div>
            <div className="flex items-center space-x-6 pt-4 text-slate-400 text-xs">
              <div className="flex items-center space-x-1.5">
                <span>✓</span> <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span>✓</span> <span>Setup in 5 minutes</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span>✓</span> <span>Stripe & Twilio ready</span>
              </div>
            </div>
          </div>

          {/* Interactive Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl shadow-2xl p-6 relative z-10 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                </div>
                <div className="text-xs text-slate-500 font-mono">dashboard.fieldflow.hvac</div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-3.5">
                    <div className="text-xs text-slate-400">Total Bookings</div>
                    <div className="text-xl font-bold text-white mt-1">42</div>
                    <div className="text-[10px] text-green-400 mt-1">▲ +12% this week</div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-3.5">
                    <div className="text-xs text-slate-400">Captured Revenue</div>
                    <div className="text-xl font-bold text-white mt-1">$8,240</div>
                    <div className="text-[10px] text-blue-400 mt-1">Stripe Connected</div>
                  </div>
                </div>
                {/* Recent Event Sim */}
                <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>Active Conversations</span>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-1">
                    <div className="text-[11px] font-semibold text-blue-400">AI Receptionist chatbot:</div>
                    <div className="text-xs text-slate-300 italic">"Suggested AC Repair booking at 123 Elm St for Monday morning..."</div>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-slate-900 border border-slate-800/80 rounded-xl px-4 py-3 text-xs">
                  <span className="text-slate-400 font-medium">Auto-dispatching to Technician:</span>
                  <span className="bg-blue-500/10 text-blue-400 font-semibold px-2.5 py-1 rounded-full border border-blue-500/20">Dave Miller</span>
                </div>
              </div>
            </div>
            {/* Visual background deck decoration */}
            <div className="absolute inset-0 bg-blue-600/10 rounded-2xl transform rotate-3 blur-sm scale-102 -z-10"></div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 border-t border-slate-800 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Why HVAC Businesses Lose Money Every Day</h2>
            <p className="text-slate-400">Local service providers operate in a hyper-competitive market. A slow response is equivalent to a lost client.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl text-left space-y-4">
              <div className="text-red-500 text-3xl font-extrabold">62%</div>
              <h4 className="text-lg font-bold text-white">Missed Calls Go Elsewhere</h4>
              <p className="text-sm text-slate-400">If a caller reaches voicemail, they hang up and call the next business in search results immediately. They won't wait.</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl text-left space-y-4">
              <div className="text-red-500 text-3xl font-extrabold">2.5h</div>
              <h4 className="text-lg font-bold text-white">Average Booking Delay</h4>
              <p className="text-sm text-slate-400">Back-and-forth emails or phone tag to coordinate times causes friction. Customers prefer direct 1-click scheduling.</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl text-left space-y-4">
              <div className="text-red-500 text-3xl font-extrabold">78%</div>
              <h4 className="text-lg font-bold text-white">Reviews Decide Bookings</h4>
              <p className="text-sm text-slate-400">Businesses with automated follow-ups get 4.8x more five-star reviews. Without review automation, satisfied clients stay silent.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Built Specifically for HVAC Teams</h2>
            <p className="text-slate-400">Everything you need to capture, book, manage, and scale your field operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                💬
              </div>
              <h3 className="text-lg font-bold text-white">AI Receptionist</h3>
              <p className="text-sm text-slate-400">Interactive chatbot diagnoses system issues, gathers address and contact details, and routes them to scheduling.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                📅
              </div>
              <h3 className="text-lg font-bold text-white">Online Scheduling</h3>
              <p className="text-sm text-slate-400">Let customers book repair dates and times directly. Integrates immediately into the business owner's scheduling calendar.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                🛠
              </div>
              <h3 className="text-lg font-bold text-white">Technician CRM</h3>
              <p className="text-sm text-slate-400">Manage your technician staff, status, and phone contacts. Drag and drop bookings to assign field jobs in 1 click.</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                ⭐️
              </div>
              <h3 className="text-lg font-bold text-white">Review Automation</h3>
              <p className="text-sm text-slate-400">Sends text invites via SMS to completed jobs, prompting homeowners to write Google reviews. Turn happy clients into marketing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 border-t border-slate-800 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How It Works</h2>
            <p className="text-slate-400">Get up and running in three simple steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="space-y-4 relative z-10 text-center md:text-left">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full font-black flex items-center justify-center text-lg shadow-lg shadow-blue-500/20 mx-auto md:mx-0">
                1
              </div>
              <h3 className="text-xl font-bold text-white">Customize Your Profile</h3>
              <p className="text-sm text-slate-400">
                Sign up, input your business hours, service areas, and technician directories.
              </p>
            </div>

            <div className="space-y-4 relative z-10 text-center md:text-left">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full font-black flex items-center justify-center text-lg shadow-lg shadow-blue-500/20 mx-auto md:mx-0">
                2
              </div>
              <h3 className="text-xl font-bold text-white">Embed Booking Widget</h3>
              <p className="text-sm text-slate-400">
                Drop our lightweight booking form link on your website, Google Business, or Yelp profiles.
              </p>
            </div>

            <div className="space-y-4 relative z-10 text-center md:text-left">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full font-black flex items-center justify-center text-lg shadow-lg shadow-blue-500/20 mx-auto md:mx-0">
                3
              </div>
              <h3 className="text-xl font-bold text-white">Manage & Dispatch</h3>
              <p className="text-sm text-slate-400">
                New requests pop up instantly on your dashboard. Confirm, assign technicians, and collect review notifications automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Simple, Predictable Pricing</h2>
            <p className="text-slate-400">Choose the plan that fits your business size. Save 20% on annual subscriptions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 space-y-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-300">Starter Plan</h3>
                <p className="text-xs text-slate-500">Perfect for single independent HVAC techs</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold text-white">$99</span>
                  <span className="ml-1 text-slate-400">/mo</span>
                </div>
                <ul className="mt-6 space-y-3.5 text-sm text-slate-300">
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Standard Booking Form</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Manage up to 2 Technicians</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Customer CRM (Basic)</li>
                  <li className="flex items-center text-slate-500"><span className="mr-2">✗</span> AI Receptionist lead capture</li>
                  <li className="flex items-center text-slate-500"><span className="mr-2">✗</span> Automated Review Request invites</li>
                </ul>
              </div>
              <Link
                href="/auth?signup=true"
                className="block w-full bg-slate-800 hover:bg-slate-700 text-white text-center py-3 rounded-xl font-semibold transition mt-8"
              >
                Choose Starter
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="bg-slate-950 border-2 border-blue-600 rounded-2xl p-8 space-y-6 flex flex-col justify-between relative">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-blue-600 text-white text-[10px] uppercase font-bold tracking-wider px-3.5 py-1 rounded-full">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100">Professional Plan</h3>
                <p className="text-xs text-blue-400">Designed for active local HVAC agencies</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold text-white">$199</span>
                  <span className="ml-1 text-slate-400">/mo</span>
                </div>
                <ul className="mt-6 space-y-3.5 text-sm text-slate-300">
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Custom Online Booking Form</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Unlimited Technicians & CRM profiles</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> **AI Receptionist** (24/7 Chat widget)</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> **Review Automations** (Twilio SMS requests)</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Stripe payment connections ready</li>
                </ul>
              </div>
              <Link
                href="/auth?signup=true"
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-bold transition mt-8 shadow-lg shadow-blue-500/20"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Booking Form Section */}
      <section id="demo" className="py-20 border-t border-slate-800 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Experience Customer Booking</h2>
            <p className="text-slate-400">
              Try the form below as if you were a customer needing an AC tune-up. Submitting it will automatically update the mock business dashboard.
            </p>
          </div>

          <div className="text-slate-900">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <div className="bg-slate-800 p-1.5 rounded-lg text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-extrabold text-sm tracking-tight text-white">
              FieldFlow<span className="text-blue-500">HVAC</span>
            </span>
          </div>
          <div>
            &copy; 2026 FieldFlow Inc. All rights reserved. Demo MVP for HVAC service businesses.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <Link href="/dashboard" className="text-blue-500 hover:underline font-semibold">
              Demo Dashboard Dashboard →
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
