require('dotenv').config();
const sgMail = require('@sendgrid/mail');

// Set your API key from .env
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: 'amrutha7590@gmail.com', // replace with the email you want to send to
  from: process.env.GMAIL_USER, // your verified sender identity in SendGrid
  subject: 'Hello from SendGrid',
  text: 'This is a test email sent using SendGrid and Node.js!',
};

sgMail
  .send(msg)
  .then(() => {
    console.log('✅ Test email sent successfully!');
  })
  .catch((error) => {
    console.error('❌ Error sending email:', error);
  });
