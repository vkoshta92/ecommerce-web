import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export async function POST(request: Request) {
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecret) {
    return NextResponse.json({ error: "Stripe secret is not configured." }, { status: 500 });
  }

  const stripe = new Stripe(stripeSecret, {
    apiVersion: "2026-04-22.dahlia",
  });

  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "AUTH_REQUIRED" }, { status: 401 });
  }

  const body = await request.json();
  const cart = body.cart;
  if (!Array.isArray(cart) || cart.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const lineItems = cart.map((item: any) => ({
    price_data: {
      currency: "inr",
      product_data: {
        name: item.product.name,
        description: item.product.description,
      },
      unit_amount: item.product.price * 100,
    },
    quantity: item.quantity,
  }));

  const stripeSession = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    customer_email: session.user.email,
    success_url: `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/?success=true`,
    cancel_url: `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/cart`,
  });

  return NextResponse.json({ url: stripeSession.url });
}
