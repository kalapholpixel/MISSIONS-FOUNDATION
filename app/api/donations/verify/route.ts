import { NextRequest, NextResponse } from 'next/server';
import { verifyPayment } from '@/lib/paystack';
import { sendDonationConfirmation } from '@/lib/email';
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
    const { reference } = await request.json();

    if (!reference) {
      return NextResponse.json(
        { error: 'Missing reference' },
        { status: 400 }
      );
    }

    // Verify payment with Paystack
    const verification = await verifyPayment(reference);

    if (verification.data.status === 'success') {
      const { amount, customer, reference: txnReference } = verification.data;

      // Update donation status in database
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data: donation } = await supabase
          .from('donations')
          .update({
            status: 'completed',
            transaction_id: txnReference,
            updated_at: new Date().toISOString(),
          })
          .eq('reference', reference)
          .select()
          .single() as any;

        // Send confirmation email to donor
        if (donation) {
          try {
            await sendDonationConfirmation(
              customer.email,
              donation.donor_name,
              amount,
              reference
            );
          } catch (emailError) {
            console.error('Failed to send confirmation email:', emailError);
            // Don't fail the request if email fails
          }
        }
      }

      return NextResponse.json({
        success: true,
        message: 'Payment verified successfully',
        data: verification.data,
      });
    } else {
      // Update donation status to failed
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase
          .from('donations')
          .update({
            status: 'failed',
            updated_at: new Date().toISOString(),
          })
          .eq('reference', reference);
      }

      return NextResponse.json(
        { error: 'Payment verification failed' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    );
  }
}

// GET endpoint for webhook verification
export async function GET(request: NextRequest) {
  const reference = request.nextUrl.searchParams.get('reference');

  if (!reference) {
    return NextResponse.json(
      { error: 'Missing reference parameter' },
      { status: 400 }
    );
  }

  try {
    const verification = await verifyPayment(reference);

    if (verification.data.status === 'success') {
      // Verify and update in database
      await POST(
        new NextRequest('http://localhost', {
          method: 'POST',
          body: JSON.stringify({ reference }),
        })
      );

      // Redirect to success page
      return NextResponse.redirect(
        new URL(
          `/thank-you?reference=${reference}&status=success`,
          process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
        )
      );
    } else {
      return NextResponse.redirect(
        new URL(
          `/donate?status=failed`,
          process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
        )
      );
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.redirect(
      new URL(
        `/donate?status=error`,
        process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
      )
    );
  }
}
