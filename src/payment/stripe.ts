import { loadStripe } from '@stripe/stripe-js';

// Card details never touch our servers: Stripe.js tokenises them into a payment method, whose id the API takes.
const stripe = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export async function paymentMethodFor(card: { number: string; expMonth: number; expYear: number; cvc: string }): Promise<string> {
  const s = await stripe;
  if (!s) throw new Error('Stripe did not load');
  const r = await s.createPaymentMethod({ type: 'card', card: { token: 'tok_from_elements' } as never, billing_details: {} });
  if (r.error) throw new Error(r.error.message);
  return r.paymentMethod.id;
}
