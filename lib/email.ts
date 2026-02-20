import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendDonationConfirmation(
  donorEmail: string,
  donorName: string,
  amount: number,
  reference: string
) {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(to right, #2563eb, #10b981); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .content { padding: 20px; background: #f9fafb; margin-top: 20px; border-radius: 8px; }
        .amount { font-size: 28px; font-weight: bold; color: #2563eb; }
        .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Thank You for Your Donation!</h1>
        </div>
        
        <div class="content">
          <p>Dear ${donorName},</p>
          
          <p>We are deeply grateful for your generous donation to MOUNTAINS FOUNDATION. Your contribution will help us continue our mission of changing lives, one step at a time.</p>
          
          <p style="text-align: center; margin: 30px 0;">
            <strong>Donation Amount:</strong><br/>
            <span class="amount">$${(amount / 100).toFixed(2)}</span>
          </p>
          
          <p><strong>Transaction Reference:</strong> ${reference}</p>
          
          <p>Your donation will be used to support:</p>
          <ul>
            <li>Educational scholarships and training programs</li>
            <li>Business startup support and mentorship</li>
            <li>Emergency financial assistance</li>
            <li>Healthcare and wellness initiatives</li>
          </ul>
          
          <p>Together, we are making a real difference in our communities. Thank you for believing in our cause!</p>
          
          <p>Warm regards,<br/><strong>MOUNTAINS FOUNDATION Team</strong></p>
        </div>
        
        <div class="footer">
          <p>MOUNTAINS FOUNDATION | 123 Charity Street, New York, NY 10001<br/>
          Questions? Contact us at info@mountainsfoundation.org</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: donorEmail,
      subject: 'Donation Confirmation - MOUNTAINS FOUNDATION',
      html: htmlContent,
    });
  } catch (error) {
    console.error('Failed to send donation confirmation email:', error);
    throw error;
  }
}

export async function sendContactFormNotification(
  name: string,
  email: string,
  subject: string,
  message: string
) {
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!adminEmail) {
    throw new Error('ADMIN_EMAIL is not configured');
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #2563eb; color: white; padding: 20px; border-radius: 8px; }
        .content { padding: 20px; background: #f9fafb; margin-top: 20px; border-radius: 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Contact Form Submission</h1>
        </div>
        
        <div class="content">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br/>')}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: adminEmail,
      replyTo: email,
      subject: `New Contact: ${subject}`,
      html: htmlContent,
    });
  } catch (error) {
    console.error('Failed to send contact form email:', error);
    throw error;
  }
}

export async function sendContactFormAcknowledgment(
  recipientEmail: string,
  name: string
) {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(to right, #2563eb, #10b981); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .content { padding: 20px; background: #f9fafb; margin-top: 20px; border-radius: 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>We Received Your Message!</h1>
        </div>
        
        <div class="content">
          <p>Hi ${name},</p>
          
          <p>Thank you for reaching out to MOUNTAINS FOUNDATION. We have received your message and will get back to you as soon as possible.</p>
          
          <p>Our team typically responds within 24-48 hours. In the meantime, feel free to visit our website to learn more about our programs and impact.</p>
          
          <p>Best regards,<br/><strong>MOUNTAINS FOUNDATION Team</strong></p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipientEmail,
      subject: 'We Received Your Message - MOUNTAINS FOUNDATION',
      html: htmlContent,
    });
  } catch (error) {
    console.error('Failed to send acknowledgment email:', error);
    throw error;
  }
}
