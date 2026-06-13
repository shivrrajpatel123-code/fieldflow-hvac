'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDb } from '../../context/DbContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { business, isAuthenticated, logout } = useDb();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth Protection - Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <p className="text-slate-400 font-medium">Checking authentication...</p>
      </div>
    );
  }

  const menuItems = [
    { name: 'Overview', path: '/dashboard', icon: '📊' },
    { name: 'Bookings', path: '/dashboard/bookings', icon: '📅' },
    { name: 'Technicians', path: '/dashboard/technicians', icon: '🛠' },
    { name: 'Customers CRM', path: '/dashboard/customers', icon: '👥' },
    { name: 'AI Receptionist', path: '/dashboard/receptionist', icon: '💬' },
    { name: 'Review Automation', path: '/dashboard/reviews', icon: '⭐' },
    { name: 'Settings', path: '/dashboard/settings', icon: '⚙️' },
  ];

  const handleSignOut = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="h-screen flex flex-col md:flex-row overflow-hidden bg-slate-50">
      
      {/* 1. DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white flex-shrink-0 h-full border-r border-slate-800">
        {/* Brand Header */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950/40">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-lg tracking-tight">
              FieldFlow<span className="text-blue-500">HVAC</span>
            </span>
          </Link>
        </div>

        {/* Business Context Profile */}
        <div className="px-6 py-4 border-b border-slate-800/60 bg-slate-950/20">
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Active Profile</p>
          <p className="font-bold text-sm text-slate-100 truncate mt-0.5">{business?.name || 'Apex Comfort HVAC'}</p>
          <span className="text-xs text-slate-400 capitalize truncate block">Owner: {business?.ownerName || 'James Apex'}</span>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'}`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sign Out Section */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:bg-slate-800/80 hover:text-red-400 transition"
          >
            <span>🚪</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* 2. MOBILE HEADER & BOTTOM NAV */}
      <div className="md:hidden flex flex-col w-full h-full">
        {/* Top Header */}
        <header className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-base tracking-tight">
              FieldFlow<span className="text-blue-500">HVAC</span>
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Business name tag */}
            <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-300 font-semibold max-w-[120px] truncate">
              {business?.name || 'Apex'}
            </span>

            {/* Logout button */}
            <button
              onClick={handleSignOut}
              className="text-xs font-semibold text-slate-400 hover:text-red-400 p-1"
              title="Sign Out"
            >
              🚪
            </button>
          </div>
        </header>

        {/* Mobile Subpages Viewport */}
        <main className="flex-1 overflow-y-auto pb-20">
          {children}
        </main>

        {/* Bottom Navigation Bar */}
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900 border-t border-slate-850 flex justify-around items-center px-2 z-50 text-white">
          {menuItems.slice(0, 5).map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-semibold transition ${isActive ? 'text-blue-500' : 'text-slate-400'}`}
              >
                <span className="text-lg mb-0.5">{item.icon}</span>
                <span>{item.name.split(' ')[0]}</span>
              </Link>
            );
          })}
          {/* Settings button explicitly in bottom menu */}
          <Link
            href="/dashboard/settings"
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-semibold transition ${pathname === '/dashboard/settings' ? 'text-blue-500' : 'text-slate-400'}`}
          >
            <span className="text-lg mb-0.5">⚙️</span>
            <span>Settings</span>
          </Link>
        </nav>
      </div>

      {/* 3. DESKTOP VIEWPORT */}
      <main className="hidden md:flex flex-col flex-1 h-full overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
