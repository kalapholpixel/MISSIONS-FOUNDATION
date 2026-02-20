import { NextRequest, NextResponse } from 'next/server';
import { initializePayment, generateReference } from '@/lib/paystack';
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
    const { amount, email, name, message } = await request.json();

    // Validate input
    if (!amount || !email || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (amount < 100) {
      return NextResponse.json(
        { error: 'Minimum donation is $1' },
        { status: 400 }
      );
    }

    // Generate unique reference
    const reference = generateReference();

    // Initialize Paystack payment
    const paymentData = await initializePayment({
      amount,
      email,
      reference,
      metadata: {
        donor_name: name,
        donor_email: email,
        message: message || '',
      },
    });

    // Store donation in database (before payment confirmation)
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.from('donations').insert({
        reference,
        amount,
        donor_name: name,
        donor_email: email,
        message: message || null,
        status: 'pending',
        created_at: new Date().toISOString(),
      } as any);
    }

    return NextResponse.json(paymentData.data);
  } catch (error) {
    console.error('Payment initialization error:', error);
    return NextResponse.json(
      { error: 'Failed to initialize payment' },
      { status: 500 }
    );
  }
}
