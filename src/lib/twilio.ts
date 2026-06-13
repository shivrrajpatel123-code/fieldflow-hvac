// Twilio SMS API Client Mock & Real Integration Helper

export interface SMSMessage {
  to: string;
  body: string;
  sid: string;
  status: 'queued' | 'sent' | 'failed';
}

/**
 * Simulates sending an SMS message.
 * If TWILIO_ACCOUNT_SID & TWILIO_AUTH_TOKEN exist, it can trigger real SMS (placeholder)
 */
export async function sendSMSNotification(
  to: string,
  body: string
): Promise<SMSMessage> {
  console.log(`[Twilio SMS Simulator] Sending to ${to}: "${body}"`);

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  const twilioConfigured =
    process.env.NEXT_PUBLIC_TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN;

  if (twilioConfigured) {
    try {
      // In a real server context:
      // const client = require('twilio')(accountSid, authToken);
      // const message = await client.messages.create({ body, from: '+15551234567', to });
      // return { to, body, sid: message.sid, status: 'sent' };
    } catch (e) {
      console.error('Real Twilio SMS failed, falling back to mock:', e);
    }
  }

  // Success simulation
  return {
    to,
    body,
    sid: `SM${Math.random().toString(36).substring(2, 17).toUpperCase()}`,
    status: 'sent'
  };
}

/**
 * Helper to draft a review request SMS
 */
export function getReviewSMSBody(businessName: string, customerName: string, bookingId: string): string {
  // Public review URL mock
  const reviewUrl = `https://fieldflow.hvac/review/${bookingId}`;
  return `Hi ${customerName}, thanks for choosing ${businessName}! Could you spare 30 seconds to review our service? Tap here: ${reviewUrl}`;
}

/**
 * Helper to draft a booking confirmation SMS
 */
export function getBookingConfirmationSMSBody(businessName: string, serviceType: string, date: string, time: string): string {
  return `FieldFlow Alert: Your booking for ${serviceType} with ${businessName} has been received for ${date} during ${time}. We will notify you once confirmed.`;
}
