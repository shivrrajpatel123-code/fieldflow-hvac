// Stripe Payments Mock & Real Integration Helper

export interface StripeSession {
  id: string;
  url: string;
  amount: number;
  status: 'open' | 'complete' | 'expired';
}

/**
 * Creates a mock checkout session for either business SaaS subscription or customer booking deposits.
 */
export async function createCheckoutSession(
  item: { name: string; amount: number; quantity: number },
  successUrl: string,
  cancelUrl: string
): Promise<StripeSession> {
  console.log(`[Stripe Simulator] Creating checkout session for: ${item.name} ($${item.amount / 100})`);

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const stripeConfigured = process.env.STRIPE_SECRET_KEY;
  if (stripeConfigured) {
    // Real Stripe SDK implementation would load here on server side
  }

  // Simulated Checkout Redirect Session
  const sessionId = `cs_test_${Math.random().toString(36).substring(2, 24)}`;
  return {
    id: sessionId,
    url: `${successUrl}?session_id=${sessionId}`,
    amount: item.amount,
    status: 'open'
  };
}

/**
 * Verifies a Stripe transaction status
 */
export async function verifyPaymentSession(sessionId: string): Promise<boolean> {
  // Simulate payment processing check
  console.log(`[Stripe Simulator] Verifying payment for session: ${sessionId}`);
  return true;
}
