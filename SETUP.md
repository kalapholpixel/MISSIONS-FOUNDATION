# MOUNTAINS FOUNDATION Website - Setup Guide

## Prerequisites

Before starting, make sure you have:
- Node.js 18+ installed
- npm or yarn
- A Paystack account (https://paystack.com)
- A Supabase account (https://supabase.com)
- Gmail account with app-specific password for email notifications

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env.local` and fill in the required values:
   ```bash
   cp .env.example .env.local
   ```

   Required environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
   - `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key
   - `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` - Paystack public key
   - `PAYSTACK_SECRET_KEY` - Paystack secret key
   - `EMAIL_USER` - Gmail address for sending emails
   - `EMAIL_PASSWORD` - Gmail app-specific password
   - `ADMIN_EMAIL` - Email to receive contact form submissions
   - `NEXT_PUBLIC_SITE_URL` - Your site URL (e.g., http://localhost:3000)

## Supabase Setup

### 1. Create Supabase Project
- Go to https://supabase.com and create a new project
- Copy your project URL and API keys

### 2. Create Database Tables

Run these SQL queries in your Supabase SQL editor:

**Donations Table:**
```sql
CREATE TABLE donations (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  reference VARCHAR(255) NOT NULL UNIQUE,
  transaction_id VARCHAR(255),
  donor_name VARCHAR(255) NOT NULL,
  donor_email VARCHAR(255) NOT NULL,
  amount INTEGER NOT NULL,
  message TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_donations_reference ON donations(reference);
CREATE INDEX idx_donations_email ON donations(donor_email);
CREATE INDEX idx_donations_status ON donations(status);
```

**Contact Messages Table:**
```sql
CREATE TABLE contact_messages (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_contact_email ON contact_messages(email);
```

**Team Members Table (Optional):**
```sql
CREATE TABLE team_members (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  bio TEXT,
  avatar_url VARCHAR(255),
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3. Set Row Level Security (RLS)

For each table, disable RLS for now (or configure based on your needs):
- Select each table
- Go to "Auth" tab
- Disable RLS for development (enable in production with proper policies)

## Paystack Setup

### 1. Create Paystack Account
- Go to https://paystack.com and sign up
- Complete your account setup

### 2. Get API Keys
- In your Paystack dashboard, go to Settings > API Keys & Webhooks
- Copy your:
  - Public Key → `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`
  - Secret Key → `PAYSTACK_SECRET_KEY`

### 3. Configure Webhook (Optional)
- In Paystack dashboard, add webhook URL:
  - `https://yourdomain.com/api/webhooks/paystack`
- This allows real-time payment verification

## Email Setup

### Gmail Configuration

1. **Enable 2-Factor Authentication**
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the generated password
   - Use this as `EMAIL_PASSWORD` in `.env.local`

**Note:** Use your Gmail address as `EMAIL_USER`

## Development

### Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── contact/
│   │   ├── donations/
│   │   │   ├── initialize/
│   │   │   └── verify/
│   │   └── webhooks/
│   ├── about/
│   ├── contact/
│   ├── donate/
│   ├── thank-you/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx (Homepage)
├── components/
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/
│   ├── email.ts
│   └── paystack.ts
├── public/
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Features

✅ **Homepage** - Hero section, about preview, impact stats, services, testimonials
✅ **About Page** - Mission, vision, core values, team members
✅ **Contact Page** - Contact form with email notifications
✅ **Donate Page** - Paystack integration, preset & custom amounts
✅ **Thank You Page** - Post-donation confirmation
✅ **Responsive Design** - Mobile, tablet, and desktop
✅ **SEO Optimized** - Meta tags, Open Graph
✅ **Security** - Server-side payment verification, input validation

## Security Checklist

- [ ] All environment variables are configured in `.env.local`
- [ ] Supabase RLS policies are configured for production
- [ ] HTTPS is enabled (required for Paystack)
- [ ] Paystack webhook is configured
- [ ] Email credentials are secure
- [ ] Database backups are enabled

## Customization

### Colors
Edit `tailwind.config.js` to change the primary and secondary colors:
```js
colors: {
  primary: '#2563eb',  // Change this
  secondary: '#10b981', // Change this
}
```

### Content
- Update company info in `components/Footer.tsx`
- Update team members in `app/about/page.tsx`
- Update services in `app/page.tsx`
- Update contact info in `app/contact/page.tsx`

## Troubleshooting

### Email not sending
- Check `.env.local` has correct Gmail credentials
- Verify app-specific password is set
- Check spam folder

### Paystack payment not working
- Verify public and secret keys are correct
- Check Paystack dashboard for test mode
- Ensure webhook is configured

### Database connection issues
- Verify Supabase URL and keys
- Check RLS policies allow access
- Ensure tables exist with correct schema

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
1. Set all environment variables
2. Run `npm run build`
3. Deploy the `.next` folder

## Support

For issues or questions:
- Create an issue in the repository
- Contact: info@mountainsfoundation.org
- Phone: +1 (234) 567-890

## License

© 2024 MOUNTAINS FOUNDATION. All rights reserved.
