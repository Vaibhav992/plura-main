import { stripe, isStripeConfigured } from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/utils";
import type { StripeCustomer } from "@/lib/types";

export async function POST(req: NextRequest) {
  // 🔥 Check if Stripe is configured
  if (!isStripeConfigured() || !stripe) {
    return NextResponse.json(
      {
        error: "Stripe is not configured. Please add STRIPE_SECRET_KEY to your .env file.",
      },
      {
        status: 503,
      }
    );
  }
  const { email, address, name, shipping }: StripeCustomer = await req.json();

  if (!email || !address || !name || !shipping) {
    return NextResponse.json("Missing required fields", {
      status: 400,
    });
  }

  try {
    const customer = await stripe.customers.create({
      email,
      name,
      address,
      shipping,
    });

    return NextResponse.json({
      customerId: customer.id,
    });
  } catch (error) {
    logger(error);

    return NextResponse.json("Internal server error", {
      status: 500,
    });
  }
}
