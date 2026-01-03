import Stripe from 'stripe';

// 🔥 Only initialize Stripe if API key is provided
// This prevents errors when Stripe is not yet configured
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

export const stripe = stripeSecretKey 
  ? new Stripe(stripeSecretKey, {
      apiVersion: '2023-10-16',
      appInfo: {
        name: "Plura App",
        version: "0.1.0",
      }
    })
  : null;

// 🔥 Helper function to check if Stripe is configured
export const isStripeConfigured = () => {
  return !!stripeSecretKey && !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
};