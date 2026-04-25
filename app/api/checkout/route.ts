



import Stripe from "stripe";
import { NextResponse } from "next/server";

export async function GET() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return NextResponse.json(
      { error: "STRIPE_SECRET_KEY is missing" },
      { status: 500 }
    );
  }

  const stripe = new Stripe(secretKey);

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: "TaskMatrix Pro",
          },
          unit_amount: 5000,
        },
        quantity: 1,
      },
    ],
    success_url: `${baseUrl}/success`,
    cancel_url: `${baseUrl}/dashboard`,
  });

  return NextResponse.redirect(session.url!, 303);
}