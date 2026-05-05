const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY); // add to .env
module.exports = stripe;
