# MOUNTAINS FOUNDATION - Deployment & Security Guide

## Pre-Deployment Checklist

### Security Review

- [ ] **Environment Variables**
  - [ ] All sensitive keys are in `.env.local` (NOT in `.env` or committed to git)
  - [ ] Paystack secret key is properly protected
  - [ ] Database credentials are secure
  - [ ] Email credentials use app-specific passwords (not main passwords)
  - [ ] Never expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code

- [ ] **Database Security**
  - [ ] Enable Row Level Security (RLS) on all tables
  - [ ] Create appropriate RLS policies:
    ```sql
    -- Allow inserts to donations (for API route)
    CREATE POLICY "Enable insert for donations" ON public.donations
      FOR INSERT WITH CHECK (true);
    
    -- Allow inserts to contact_messages (for API route)
    CREATE POLICY "Enable insert for contact_messages" ON public.contact_messages
      FOR INSERT WITH CHECK (true);
    
    -- Allow updates to donations (for admin)
    CREATE POLICY "Enable update for donations" ON public.donations
      FOR UPDATE USING (auth.role() = 'service_role');
    ```
  - [ ] Restrict public table access appropriately
  - [ ] Enable audit logging

- [ ] **API Security**
  - [ ] Input validation on all endpoints (implemented with Zod or manual checks)
  - [ ] Rate limiting configured on contact and donation endpoints
  - [ ] CORS properly configured for your domain
  - [ ] No sensitive data logged to client
  - [ ] API keys are environment variables only

- [ ] **Paystack Integration**
  - [ ] Server-side payment verification implemented ✓
  - [ ] Reference numbers are unique per transaction ✓
  - [ ] Webhook security configured (if using webhooks)
  - [ ] Test mode verified before going live
  - [ ] Production keys configured correctly
  - [ ] Amount validation prevents negative amounts

- [ ] **Form Security**
  - [ ] Input validation on all forms
  - [ ] XSS protection enabled
  - [ ] CSRF tokens if applicable
  - [ ] Rate limiting on contact form

- [ ] **Email Security**
  - [ ] Email templates have no XSS vulnerabilities
  - [ ] Sensitive data not included in emails
  - [ ] Email headers properly configured to prevent spoofing

- [ ] **HTTPS & SSL**
  - [ ] HTTPS enabled on production domain
  - [ ] SSL certificate valid and auto-renewing
  - [ ] HTTP redirects to HTTPS

- [ ] **Code Review**
  - [ ] No hardcoded credentials in codebase
  - [ ] No debug code left in production
  - [ ] Error messages don't expose system details
  - [ ] API errors properly sanitized

## Deployment Options

### 1. **Vercel (Recommended)**

Vercel is the official Next.js hosting platform and the easiest deployment option.

#### Steps:
1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/mountains-foundation.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Sign in with GitHub
   - Import your repository
   - Select "Next.js" framework
   - Click "Deploy"

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings > Environment Variables
   - Add all variables from `.env.local`:
     ```
     NEXT_PUBLIC_SUPABASE_URL=...
     NEXT_PUBLIC_SUPABASE_ANON_KEY=...
     SUPABASE_SERVICE_ROLE_KEY=...
     NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=...
     PAYSTACK_SECRET_KEY=...
     EMAIL_USER=...
     EMAIL_PASSWORD=...
     ADMIN_EMAIL=...
     NEXT_PUBLIC_SITE_URL=https://yourdomain.com
     ```
   - Ensure production and preview variables are set correctly

4. **Custom Domain**
   - In Vercel > Settings > Domains
   - Add your custom domain
   - Update DNS records as instructed

#### Advantages:
- Zero-config deployment
- Automatic SSL/HTTPS
- Built-in analytics
- Automatic deployments on push
- Preview deployments for PRs
- Easy rollback

### 2. **Railway**

#### Steps:
1. Push code to GitHub
2. Go to https://railway.app
3. Create new project > GitHub repo
4. Add environment variables
5. Railway automatically detects Next.js
6. Your app deploys automatically

### 3. **Netlify**

#### Steps:
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables
5. Deploy

### 4. **Self-hosted (VPS)**

#### Requirements:
- Node.js 18+
- npm or yarn
- Docker (optional but recommended)
- nginx or Apache for reverse proxy

#### Docker Deployment:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY .next ./
COPY public ./public

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t mountains-foundation .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=... \
  -e PAYSTACK_SECRET_KEY=... \
  mountains-foundation
```

## Post-Deployment

### Verification Checklist

- [ ] **Test Homepage**
  - [ ] All sections load correctly
  - [ ] Responsive on mobile/tablet/desktop
  - [ ] Navigation links work
  - [ ] CTA buttons functional

- [ ] **Test Donate Page**
  - [ ] Paystack buttons appear
  - [ ] Form validation works
  - [ ] Payment flow completes
  - [ ] Redirect to thank you page works
  - [ ] Confirmation email sends

- [ ] **Test Contact Page**
  - [ ] Form submits successfully
  - [ ] Validation works
  - [ ] Admin receives email
  - [ ] User gets acknowledgment email
  - [ ] Success message displays

- [ ] **Test About Page**
  - [ ] Content displays correctly
  - [ ] Team members load
  - [ ] Layout responsive

- [ ] **SEO Verification**
  - [ ] Meta tags present in page source
  - [ ] Sitemap at `/sitemap.xml`
  - [ ] Robots.txt at `/robots.txt`
  - [ ] Canonical URLs set
  - [ ] Open Graph tags present

- [ ] **Performance**
  - [ ] Page load time < 3 seconds
  - [ ] Lighthouse score > 80
  - [ ] Images optimized
  - [ ] No console errors

- [ ] **Security**
  - [ ] HTTPS enforced
  - [ ] No environment variables exposed
  - [ ] Input validation working
  - [ ] No sensitive data in logs

## Monitoring

### Setup Monitoring

1. **Error Tracking**
   - Integrate Sentry or similar
   - Monitor API errors
   - Track failed payments

2. **Analytics**
   - Google Analytics for user behavior
   - Hotjar for user sessions
   - Custom analytics for donation funnel

3. **Uptime Monitoring**
   - Setup uptime monitoring (Pingdom, UptimeRobot)
   - Set up alerts for downtime

4. **Email Deliverability**
   - Monitor email sending
   - Check spam folder issues
   - Setup bounce handling

## Maintenance

### Regular Tasks

- [ ] **Weekly**
  - [ ] Monitor error logs
  - [ ] Check payment processing
  - [ ] Verify email sending

- [ ] **Monthly**
  - [ ] Review analytics
  - [ ] Check database size
  - [ ] Update dependencies

- [ ] **Quarterly**
  - [ ] Security audit
  - [ ] Performance review
  - [ ] Backup verification

## Scaling

When traffic increases:

1. **Database**
   - Monitor Supabase usage
   - Upgrade plan if needed
   - Implement caching if necessary

2. **API Endpoints**
   - Add rate limiting
   - Implement API caching
   - Use CDN for static assets

3. **Email Service**
   - Switch to SendGrid/AWS SES if volume increases
   - Implement email queue

## Rollback Procedure

If deployment has issues:

### Vercel:
1. Go to Vercel > Deployments
2. Find the last working deployment
3. Click the three dots > Set as Production

### Docker:
```bash
docker run -p 3000:3000 <previous-image-hash>
```

## Environment Variables by Deployment

### Development (`localhost:3000`)
- All vars point to development services
- Can use test credentials

### Staging
- Use staging Paystack keys
- Use staging database
- Test all features

### Production
- Use production Paystack keys
- Use production database (encrypted backup)
- Enable all security features

## Support & Troubleshooting

### Common Issues

**Payment not working:**
- Verify Paystack keys in environment
- Check Paystack account is approved
- Test in Paystack test mode first
- Check browser console for errors

**Email not sending:**
- Verify Gmail credentials
- Check app-specific password is set
- Verify admin email address
- Check spam folder

**Database errors:**
- Verify Supabase keys
- Check RLS policies
- Ensure tables exist
- Monitor connection limits

**Deployment fails:**
- Check build logs
- Verify environment variables
- Ensure Node version matches
- Check disk space

## Additional Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment/vercel)
- [Vercel Documentation](https://vercel.com/docs)
- [Supabase Security](https://supabase.com/docs/guides/auth)
- [Paystack Security](https://paystack.com/help/security)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

## Emergency Contacts

- **Vercel Support**: https://vercel.com/support
- **Supabase Support**: https://supabase.com/docs/support
- **Paystack Support**: https://paystack.com/help/support

---

Last Updated: 2024
Maintained by: MOUNTAINS FOUNDATION Team
