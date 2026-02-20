import { NextRequest, NextResponse } from 'next/server';
import { sendContactFormNotification, sendContactFormAcknowledgment } from '@/lib/email';
import { createClient } from '@supabase/supabase-js';

function getSupabaseClient() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return null;
  }
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validate input
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Store contact message in database
    const supabase = getSupabaseClient();
    if (supabase) {
      const { error: dbError } = await supabase.from('contact_messages').insert({
        name,
        email,
        subject,
        message,
        created_at: new Date().toISOString(),
      } as any);

      if (dbError) {
        console.error('Database error:', dbError);
        return NextResponse.json(
          { error: 'Failed to store message' },
          { status: 500 }
        );
      }
    }

    // Send email to admin
    try {
      await sendContactFormNotification(name, email, subject, message);
    } catch (error) {
      console.error('Failed to send admin notification:', error);
      // Continue even if admin email fails
    }

    // Send acknowledgment email to user
    try {
      await sendContactFormAcknowledgment(email, name);
    } catch (error) {
      console.error('Failed to send acknowledgment email:', error);
      // Continue even if user email fails
    }

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
