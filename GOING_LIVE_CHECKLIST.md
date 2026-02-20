# MOUNTAINS FOUNDATION - Going Live Checklist

Complete this checklist before launching to production.

## 1. Domain & Hosting Setup

- [ ] Domain name registered
- [ ] Nameservers configured
- [ ] SSL certificate installed
- [ ] HTTPS working and enforced
- [ ] DNS records pointing to host
- [ ] CDN configured (optional but recommended)

## 2. Environment Configuration

### Production Environment Variables
- [ ] `NEXT_PUBLIC_SUPABASE_URL` - Production Supabase URL
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Production Supabase key
- [ ] `SUPABASE_SERVICE_ROLE_KEY` - Secure and not logged
- [ ] `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` - Production Paystack key
- [ ] `PAYSTACK_SECRET_KEY` - Secure and not logged
- [ ] `EMAIL_USER` - Gmail or production email service
- [ ] `EMAIL_PASSWORD` - App-specific password
- [ ] `ADMIN_EMAIL` - Organization admin email
- [ ] `NEXT_PUBLIC_SITE_URL` - Production domain URL

### Verification
- [ ] No environment variables in `.env` file
- [ ] `.env.local` is in `.gitignore`
- [ ] All secrets are in deployment platform's secure storage
- [ ] Test environment variables in staging first

## 3. Database Setup

- [ ] Supabase production database created
- [ ] All tables created (donations, contact_messages)
- [ ] RLS policies enabled and configured
- [ ] Backup strategy implemented
- [ ] Database encryption enabled
- [ ] Connection pooling configured if needed
- [ ] Indexes created for common queries

### SQL for RLS Policies
- [ ] Execute RLS policies SQL from SETUP.md
- [ ] Test that API routes can write to tables
- [ ] Verify public access is restricted

## 4. Paystack Configuration

- [ ] Paystack account in good standing
- [ ] KYC verification completed
- [ ] Production Paystack keys obtained
- [ ] Test transactions verified
- [ ] Webhook URL configured (if using webhooks)
- [ ] Webhook secret secured
- [ ] Payment limits verified
- [ ] Settlement account configured

### Testing
- [ ] Test successful payment flow
- [ ] Test failed payment flow
- [ ] Test custom amount donations
- [ ] Verify database records created
- [ ] Verify confirmation emails sent

## 5. Email Service

- [ ] Gmail account or SendGrid account ready
- [ ] App-specific password generated (Gmail)
- [ ] Test email sending from contact form
- [ ] Test donation confirmation email
- [ ] Test admin notification email
- [ ] Check email formatting in different clients
- [ ] Verify links in emails work
- [ ] Setup DKIM/SPF records (Gmail auto handles, SendGrid needs setup)

### Email Templates
- [ ] Donation confirmation email tested
- [ ] Admin notification email tested
- [ ] Contact form acknowledgment email tested
- [ ] No broken links in emails
- [ ] Professional branding in emails

## 6. Content Review

- [ ] All pages content reviewed
- [ ] No placeholder text remaining
- [ ] Phone numbers updated to real contact info
- [ ] Email addresses updated
- [ ] Social media links correct
- [ ] Team member information accurate
- [ ] Address information verified
- [ ] Testimonials checked for accuracy

## 7. SEO Configuration

- [ ] Meta tags verified on all pages
- [ ] Meta descriptions meaningful and unique
- [ ] Sitemap.xml accessible
- [ ] Robots.txt configured correctly
- [ ] Google Analytics configured
- [ ] Google Search Console verified
- [ ] Open Graph tags present
- [ ] Twitter card tags present
- [ ] Canonical URLs set

### Tools
- [ ] Run Google Lighthouse audit
- [ ] Run GTmetrix performance test
- [ ] Check with Google Mobile-Friendly Test
- [ ] Validate with Google Rich Results Test

## 8. Security Review

### Code Security
- [ ] No hardcoded credentials in code
- [ ] No debug code in production
- [ ] Error messages sanitized (don't expose system details)
- [ ] SQL injection prevention verified
- [ ] XSS protection enabled
- [ ] CSRF tokens if applicable

### API Security
- [ ] Rate limiting configured
- [ ] Input validation on all endpoints
- [ ] Output encoding configured
- [ ] API endpoints secured
- [ ] CORS properly configured

### Database Security
- [ ] RLS policies enabled
- [ ] No default passwords used
- [ ] Encryption at rest enabled
- [ ] Backup encryption enabled
- [ ] Access logs reviewed

### Paystack Security
- [ ] Secret key never exposed client-side
- [ ] Server-side payment verification working
- [ ] Amount validation prevents negative amounts
- [ ] Transaction references are unique
- [ ] No test data in production

## 9. Performance Optimization

- [ ] Images optimized
- [ ] CSS minimized
- [ ] JavaScript code split
- [ ] Page load time < 3 seconds
- [ ] Lighthouse score > 80
- [ ] No console errors
- [ ] No console warnings

## 10. Testing

### Functionality Testing
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Contact form submits successfully
- [ ] Contact form validation works
- [ ] Donation flow works end-to-end
- [ ] Thank you page displays correctly
- [ ] About page loads
- [ ] Responsive design verified (mobile, tablet, desktop)

### Payment Testing
- [ ] Test payment with valid card (use Paystack test cards)
- [ ] Test payment failure scenario
- [ ] Verify database entries created
- [ ] Verify confirmation email sent
- [ ] Verify admin email received
- [ ] Test custom amount donation

### Cross-Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers (iOS Safari, Chrome Android)

### Form Testing
- [ ] Contact form validation
- [ ] Email validation
- [ ] Required field validation
- [ ] Long text handling
- [ ] Special characters in input

## 11. Analytics & Monitoring

- [ ] Google Analytics installed and tracking
- [ ] Conversion goals configured
- [ ] Error tracking enabled (Sentry or similar)
- [ ] Uptime monitoring enabled
- [ ] Email delivery monitoring configured
- [ ] Payment failure alerts configured
- [ ] Database monitoring enabled

## 12. Backup & Disaster Recovery

- [ ] Automated database backups enabled
- [ ] Backup retention policy set (30+ days)
- [ ] Test backup restoration
- [ ] Disaster recovery plan documented
- [ ] Contact list for emergencies
- [ ] Rollback procedure tested

## 13. Documentation

- [ ] README.md is complete and accurate
- [ ] SETUP.md has all required information
- [ ] DEPLOYMENT.md reviewed
- [ ] Team trained on deployment procedures
- [ ] Support contact information documented
- [ ] Emergency procedures documented

## 14. Legal & Compliance

- [ ] Privacy Policy written
- [ ] Terms of Service written
- [ ] Payment terms documented
- [ ] Donation receipt template verified
- [ ] GDPR compliance checked (if applicable)
- [ ] Legal review completed

## 15. Final Pre-Launch

- [ ] All checklist items completed
- [ ] Staging environment mirrors production
- [ ] All team members notified of launch
- [ ] Support team trained
- [ ] Communication plan in place
- [ ] Monitoring dashboard ready
- [ ] Incident response plan ready

## 16. Launch Day

- [ ] Final smoke test on production
- [ ] Monitor error logs
- [ ] Monitor analytics
- [ ] Monitor payment processing
- [ ] Monitor email delivery
- [ ] Be ready to rollback if issues occur
- [ ] Test customer flow one more time

## Post-Launch (First 48 Hours)

- [ ] Monitor performance metrics
- [ ] Check error rates
- [ ] Monitor payment success rate
- [ ] Verify email delivery
- [ ] Check user feedback
- [ ] Monitor database performance
- [ ] Verify backups running
- [ ] Test incident response procedures

## Sign-Off

- [ ] Project Manager Approval: _________________ Date: _______
- [ ] Lead Developer Approval: _________________ Date: _______
- [ ] Security Review Approval: ________________ Date: _______
- [ ] Business Owner Approval: _________________ Date: _______

---

## Emergency Contacts

**In case of critical issues:**

- **Hosting Support**: [Provider Support URL]
- **Database Support**: support@supabase.com
- **Payment Support**: support@paystack.com
- **Email Support**: Google/SendGrid support

## Important URLs

- Production: https://mountainsfoundation.org
- Vercel Dashboard: https://vercel.com/dashboard
- Supabase Console: https://app.supabase.com
- Paystack Dashboard: https://dashboard.paystack.com
- Google Analytics: https://analytics.google.com

---

**Checklist Last Updated**: January 2024  
**Next Review Date**: [Set 6 months from launch]
