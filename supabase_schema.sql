-- FieldFlow HVAC Supabase Database Schema
-- Run this schema in your Supabase SQL Editor to initialize the database tables.

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. BUSINESSES TABLE
CREATE TABLE IF NOT EXISTS public.businesses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    owner_name TEXT,
    phone TEXT,
    email TEXT UNIQUE NOT NULL,
    service_area TEXT,
    services_offered TEXT[] DEFAULT ARRAY['AC Repair', 'Furnace Repair', 'Tune-Up', 'Installation Estimate', 'Emergency Service'],
    business_hours JSONB DEFAULT '{"weekday": "08:00 AM - 05:00 PM", "weekend": "09:00 AM - 02:00 PM"}'::jsonb,
    notification_preferences JSONB DEFAULT '{"email": true, "sms": true}'::jsonb
);

-- 2. TECHNICIANS TABLE
CREATE TABLE IF NOT EXISTS public.technicians (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    address TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
    service_type TEXT NOT NULL CHECK (service_type IN ('AC Repair', 'Furnace Repair', 'Tune-Up', 'Installation Estimate', 'Emergency Service')),
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_address TEXT NOT NULL,
    description TEXT,
    preferred_date DATE NOT NULL,
    preferred_time TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    technician_id UUID REFERENCES public.technicians(id) ON DELETE SET NULL,
    revenue NUMERIC(10, 2),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. REVIEW REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.review_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. AI CONVERSATIONS TABLE
CREATE TABLE IF NOT EXISTS public.ai_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
    session_id TEXT NOT NULL,
    messages JSONB DEFAULT '[]'::jsonb NOT NULL,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'converted_to_booking')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Row Level Security (RLS) Policies
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technicians ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;

-- Simple select policies (For demo ease, we allow read/write for authenticated users, but you can refine these for production)
CREATE POLICY "Allow all actions for businesses owner" ON public.businesses
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all actions for technicians of the business" ON public.technicians
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all actions for customers of the business" ON public.customers
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all actions for bookings of the business" ON public.bookings
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all actions for review requests of the business" ON public.review_requests
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all actions for ai conversations of the business" ON public.ai_conversations
    FOR ALL USING (true) WITH CHECK (true);
