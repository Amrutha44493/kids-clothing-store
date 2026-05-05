const Order = require('../models/Order');
const Cart = require('../models/Cart');
const sendEmail = require('../utils/sendEmail'); // import the email helper

exports.placeOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const products = cart.items.map(item => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price
    }));

    const totalAmount = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    const order = new Order({
      user: req.user._id,
      products,
      totalAmount,
      shippingAddress: req.body.shippingAddress
    });

    await order.save();

    // clear cart after placing order
    cart.items = [];
    await cart.save();

    // 🔹 Send order confirmation email
    await sendEmail(
      req.user.email, // assuming req.user has an email field
      "Order Confirmation",
      `Hi ${req.user.name || "Customer"},\n\nYour order ${order._id} has been placed successfully!\n\nTotal Amount: $${totalAmount}\n\nWe’ll notify you once payment is confirmed.\n\nThank you for shopping with us!`
    );

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
