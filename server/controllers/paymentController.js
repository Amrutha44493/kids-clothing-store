const stripe = require('../config/stripe');
const Order = require('../models/Order');
const sendEmail = require('../utils/sendEmail'); // import email helper

// Create checkout session
exports.createCheckoutSession = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId).populate('products.product');

    if (!order) return res.status(404).json({ message: "Order not found" });

    const lineItems = order.products.map(item => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.product.name,
        },
        unit_amount: item.price * 100, // Stripe expects cents
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: 'http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'http://localhost:3000/cancel',
    });

    // Save session ID in order for tracking
    order.paymentInfo = { sessionId: session.id };
    await order.save();

    res.json({ id: session.id, url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Handle Stripe webhook for payment success
exports.handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;

      // Find the order linked to this session
      const order = await Order.findOne({ 'paymentInfo.sessionId': session.id }).populate('user');
      if (order) {
        order.status = 'Paid';
        await order.save();

        // 🔹 Send payment success email
        await sendEmail(
          order.user.email,
          "Payment Successful",
          `Hi ${order.user.name || "Customer"},\n\nYour payment for order ${order._id} was successful!\n\nTotal Amount: $${order.totalAmount}\n\nThank you for shopping with us.`
        );
      }
    }

    res.json({ received: true });
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
};
