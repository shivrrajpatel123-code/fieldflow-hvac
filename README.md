# FieldFlow HVAC MVP

FieldFlow HVAC is a mobile-first SaaS MVP web application engineered for local HVAC service businesses. It enables customers to request diagnostic services online and allows business owners to manage bookings, technicians, CRM client records, automated reviews, and AI lead capture agents.

---

## ⚡ Quick Start (Zero-Setup Demo Mode)

To run the interactive demo immediately without setting up databases or API accounts:

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

> [!TIP]
> **No API Keys Needed to Demo:**
> The app is built with a local storage state provider. Submitting customer bookings on the landing page, completing jobs, assigning technicians, or updating settings will modify the local database instantly and persist across page refreshes.

---

## 📂 Core Features & Page Map

1. **Landing Page (`/`)**: Headline “Turn missed HVAC calls into booked jobs” CTA, features, pricing tables, and interactive demo scheduler form.
2. **Business Auth (`/auth`)**: Account login & signup toggle, featuring a **Fast Lane Login** button for instant dashboard preview.
3. **Business Onboarding (`/onboarding`)**: Profile configurations for service scopes, hours, and default HVAC service offerings.
4. **Operations Overview (`/dashboard`)**: Analytics KPIs, total revenue tracker, pending bookings counts, upcoming schedules, and recent customer records.
5. **Booking Dispatch (`/dashboard/bookings`)**: Route status filters (Pending, Confirmed, Completed, Cancelled), rescheduling date/time, and technician assignments.
6. **Technician CRM (`/dashboard/technicians`)**: Technician status toggle (Active/Inactive), mobile logs, and registration forms.
7. **CRM Database (`/dashboard/customers`)**: Searchable customer files, total invoiced metric counters, and individual chronological job sheets (`/dashboard/customers/[id]`).
8. **AI Receptionist Sandbox (`/dashboard/receptionist`)**: Virtual diagnostic assistant that guides clients through system types, blower indicators, emergency statuses, addresses, times, and translates chat transcripts directly into active bookings.
9. **Review Automations (`/dashboard/reviews`)**: Select completed jobs to trigger simulated Twilio Google review link requests via text.
10. **Business Settings (`/dashboard/settings`)**: Adjust company profiles, edit service categories catalog, toggle email/SMS alerts, and integrate simulated Stripe payouts.

---

## 🛠 Production Setup (Supabase & Integrations)

When you are ready to connect a real production database and external APIs, configure the variables:

### 1. Database Setup (Supabase)
1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard.
3. Copy the contents of the `supabase_schema.sql` file in the root of this project and run the SQL query to instantiate the tables and Row-Level Security (RLS) policies.
4. Go to **Project Settings > API**, retrieve your Project URL and Anon Public API Key.

### 2. Configure Environment Variables
Copy `.env.example` in the root directory and rename it to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in the values inside `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_OPENAI_API_KEY` (Enables GPT-4o conversational diagnostic slot extractions)
- `STRIPE_SECRET_KEY` (Enables subscription and deposit processing hooks)
- `NEXT_PUBLIC_TWILIO_ACCOUNT_SID` & `TWILIO_AUTH_TOKEN` (Enables real SMS dispatching for review requests)

---

## 🏗 Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide Icons
- **Database/Auth**: Supabase (ready) / LocalStorage (demo fallback)
- **Payments**: Stripe (ready)
- **SMS**: Twilio (ready)
- **AI Agent**: OpenAI GPT-4o-mini (ready)
