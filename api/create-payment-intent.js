import Stripe from 'stripe';

export default async function handler(req, res) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    const { amount, email, name } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      receipt_email: email,
      metadata: { name },
      automatic_payment_methods: { enabled: true }
    });

    res.status(200).json({
      clientSecret: paymentIntent.client_secret
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
