import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DbProvider } from '../context/DbContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FieldFlow HVAC | Turn missed calls into booked jobs',
  description: 'FieldFlow HVAC is the ultimate booking, CRM, and AI receptionist platform for local HVAC businesses. Automate bookings, manage technicians, follow up on reviews, and capture leads.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full bg-slate-50 text-slate-900 antialiased`}>
        <DbProvider>
          {children}
        </DbProvider>
      </body>
    </html>
  );
}
