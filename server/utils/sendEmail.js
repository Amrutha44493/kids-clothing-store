const sgMail = require('../config/sendgrid');

const sendEmail = async (to, subject, text) => {
  try {
    const msg = {
      to,
      from: process.env.GMAIL_USER, // your verified sender email in SendGrid
      subject,
      text
    };
    await sgMail.send(msg);
    console.log("Email sent successfully via SendGrid");
  } catch (err) {
    console.error("SendGrid error:", err);
  }
};

module.exports = sendEmail;
