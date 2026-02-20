# MOUNTAINS FOUNDATION Website

A professional, modern, responsive, and secure website for a non-profit organization with integrated Paystack payment processing, contact form management, and donor database.

## Features

✨ **Core Features**
- 🏠 Professional Homepage with hero section, impact stats, and testimonials
- 👥 About & Team page with mission, vision, and team member profiles
- 📧 Contact form with email notifications and validation
- 💳 Secure Paystack donation system with preset and custom amounts
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🔍 SEO optimized with meta tags and sitemaps
- 🔐 Enterprise-grade security with server-side payment verification

## Tech Stack

**Frontend:**
- Next.js 14 (React 18)
- Tailwind CSS for styling
- TypeScript for type safety
- Client-side form handling with React hooks

**Backend:**
- Next.js API routes
- Supabase for database (PostgreSQL)
- Nodemailer for email notifications

**Payment:**
- Paystack for secure payment processing
- Server-side payment verification

## Quick Start

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- Supabase account
- Paystack account
- Gmail account for email notifications

### Installation

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and add your API keys (see [SETUP.md](./SETUP.md))

3. **Create Supabase database**
   - Create tables using the SQL provided in [SETUP.md](./SETUP.md)
   - Configure RLS policies

4. **Start development server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── contact/              # Contact form API endpoint
│   │   ├── donations/
│   │   │   ├── initialize/       # Start Paystack payment
│   │   │   └── verify/           # Verify payment & update DB
│   │   └── webhooks/             # Webhook handlers
│   ├── about/                    # About & Team page
│   ├── contact/                  # Contact page
│   ├── donate/                   # Donation page
│   ├── thank-you/                # Post-donation page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/
│   ├── Header.tsx                # Navigation header
│   └── Footer.tsx                # Footer
├── lib/
│   ├── email.ts                  # Email sending utilities
│   └── paystack.ts               # Paystack API integration
├── public/
│   ├── sitemap.xml               # XML sitemap
│   └── robots.txt                # Search engine directives
├── .env.example                  # Environment variables template
├── SETUP.md                      # Setup instructions
├── DEPLOYMENT.md                 # Deployment & security guide
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies
```

## Documentation

- **[SETUP.md](./SETUP.md)** - Complete setup guide with Supabase and Paystack configuration
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment options, security checklist, and monitoring

## Pages

### Homepage (`/`)
- Hero section with compelling headline
- About preview section
- Impact statistics with counters
- Services/Programs offered
- Client testimonials
- Call to action
- Footer with contact info

### About Page (`/about`)
- Organization story
- Mission and vision
- Core values
- Team member profiles with bios

### Contact Page (`/contact`)
- Contact form with validation
- Email, phone, WhatsApp contact info
- Office address
- Google Map embed
- Email notifications to admin and user

### Donate Page (`/donate`)
- Preset donation amounts ($10, $25, $50, $100)
- Custom amount input
- Donor information form
- Paystack payment integration
- FAQ section

### Thank You Page (`/thank-you`)
- Donation confirmation
- Transaction reference
- Impact explanation
- Call to action

## Security Features

✅ **Authentication & Authorization**
- Server-side payment verification with Paystack
- Unique transaction references
- Secure API routes with environment variable protection

✅ **Data Protection**
- HTTPS/SSL enforced
- Database encryption at rest
- Secure credential handling
- Input validation and sanitization
- XSS protection

✅ **Payment Security**
- Server-side Paystack verification
- Amount validation
- Transaction reference verification
- Secure webhook handling

✅ **Email Security**
- No sensitive data in emails
- Proper email headers
- Confirmation and acknowledgment emails
- Admin notifications

## API Endpoints

### POST `/api/donations/initialize`
Initialize a Paystack payment
```json
{
  "amount": 1000,           // Amount in cents
  "email": "user@example.com",
  "name": "John Doe",
  "message": "Optional message"
}
```

### POST `/api/donations/verify`
Verify payment and update database
```json
{
  "reference": "MOUNTAINS-123456"
}
```

### POST `/api/contact`
Submit contact form
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "Message content"
}
```

## Environment Variables

See `.env.example` for the full list. Key variables:

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key
- `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` - Paystack public key
- `PAYSTACK_SECRET_KEY` - Paystack secret key (keep secret!)
- `EMAIL_USER` - Gmail account for sending emails
- `EMAIL_PASSWORD` - Gmail app-specific password
- `ADMIN_EMAIL` - Admin email for contact form submissions

## Customization

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#2563eb',      // Blue
  secondary: '#10b981',    // Green
}
```

### Content
- Homepage content: `app/page.tsx`
- Team members: `app/about/page.tsx`
- Services: Update in `app/page.tsx` "How We Help" section
- Contact info: `components/Footer.tsx`

## Development

### Build
```bash
npm run build
```

### Lint
```bash
npm run lint
```

### Production Start
```bash
npm run build
npm run start
```

## Deployment

### Recommended: Vercel
1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables
4. Deploy with one click

### Other Options
- Railway
- Netlify
- Self-hosted with Docker

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Database Schema

### donations table
```sql
- id (bigint, primary key)
- reference (varchar, unique)
- transaction_id (varchar)
- donor_name (varchar)
- donor_email (varchar)
- amount (integer)
- message (text)
- status (varchar: pending/completed/failed)
- created_at (timestamp)
- updated_at (timestamp)
```

### contact_messages table
```sql
- id (bigint, primary key)
- name (varchar)
- email (varchar)
- subject (varchar)
- message (text)
- created_at (timestamp)
```

## Performance Optimizations

- Image optimization with Next.js Image component
- CSS minification with Tailwind
- JavaScript code splitting
- Automatic static optimization
- API route caching where applicable

## SEO

- Meta tags on all pages
- Open Graph tags for social sharing
- Sitemap at `/sitemap.xml`
- Robots.txt configuration
- Canonical URLs
- Proper heading structure

## Support & Troubleshooting

For setup issues, see [SETUP.md](./SETUP.md)
For deployment issues, see [DEPLOYMENT.md](./DEPLOYMENT.md)

**Common Issues:**
- Payment not processing → Check Paystack keys in `.env.local`
- Emails not sending → Verify Gmail credentials
- Database errors → Confirm Supabase configuration

## Contributing

When making changes:
1. Test locally with `npm run dev`
2. Build with `npm run build`
3. Follow the existing code style
4. Update documentation if needed

## License

© 2024 MOUNTAINS FOUNDATION. All rights reserved.

## Contact

- **Website**: https://mountainsfoundation.org
- **Email**: info@mountainsfoundation.org
- **Phone**: +1 (234) 567-890
- **WhatsApp**: +1 (234) 567-890

---

**Last Updated**: January 2024
**Maintained by**: MOUNTAINS FOUNDATION Team
**Next.js Version**: 14.x
**Node.js Required**: 18+
