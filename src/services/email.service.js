import nodemailer from 'nodemailer';

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};

// Send email
export const sendEmail = async (options) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `${process.env.EMAIL_FROM_NAME || 'Rinen Corporation'} <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
    to: options.to,
    subject: options.subject,
    text: options.text,
    html: options.html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Send order confirmation email
export const sendOrderConfirmation = async (order, user) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #8B6B5C; color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
        .content { background: #fff; padding: 30px; border: 1px solid #e5e5e5; }
        .footer { background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 12px 12px; font-size: 14px; color: #666; }
        .button { display: inline-block; padding: 12px 24px; background: #8B6B5C; color: white; text-decoration: none; border-radius: 8px; margin: 20px 0; }
        .order-details { background: #fafafa; padding: 20px; border-radius: 8px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Order Confirmation</h1>
        </div>
        <div class="content">
          <h2>Thank you for your order, ${user.firstName}!</h2>
          <p>Your order has been received and is being processed.</p>
          
          <div class="order-details">
            <h3>Order Details</h3>
            <p><strong>Order Number:</strong> ${order.orderNumber}</p>
            <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
            <p><strong>Total Amount:</strong> ₹${order.total}</p>
            <p><strong>Status:</strong> ${order.status}</p>
          </div>
          
          <p>We'll send you another email when your order has been shipped.</p>
          
          <a href="${process.env.FRONTEND_URL}/orders/${order.id}" class="button">View Order Details</a>
        </div>
        <div class="footer">
          <p>Rinen Corporation - Comfort in Every Thread</p>
          <p>R-278, Greater Kailash - I, New Delhi, India - 110048</p>
          <p>Email: hello@rinencorp.com | Phone: +91 9811-820-186</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: user.email,
    subject: `Order Confirmation - ${order.orderNumber}`,
    html,
  });
};

// Send booking reminder
export const sendBookingReminder = async (booking, user) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #8B6B5C; color: white; padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
        .content { background: #fff; padding: 30px; border: 1px solid #e5e5e5; }
        .footer { background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 12px 12px; font-size: 14px; color: #666; }
        .booking-info { background: #fafafa; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .highlight { color: #8B6B5C; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Booking Reminder</h1>
        </div>
        <div class="content">
          <h2>Hi ${user.firstName},</h2>
          <p>This is a friendly reminder about your upcoming booking.</p>
          
          <div class="booking-info">
            <h3>Booking Details</h3>
            <p><strong>Booking Number:</strong> ${booking.bookingNumber}</p>
            <p><strong>Date:</strong> <span class="highlight">${new Date(booking.bookingDate).toLocaleDateString()}</span></p>
            <p><strong>Time:</strong> <span class="highlight">${booking.bookingTime || 'Not specified'}</span></p>
          </div>
          
          <p>We look forward to serving you!</p>
        </div>
        <div class="footer">
          <p>Rinen Corporation - Comfort in Every Thread</p>
          <p>Email: hello@rinencorp.com | Phone: +91 9811-820-186</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Booking Reminder',
    html,
  });
};
