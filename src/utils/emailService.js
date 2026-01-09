/**
 * Email Service for Order Confirmations
 *
 * In production, this would integrate with an email service like:
 * - SendGrid
 * - Mailgun
 * - AWS SES
 * - EmailJS
 *
 * For now, this logs the email details to the console.
 * To implement real email functionality, you would:
 * 1. Set up a backend API endpoint to handle email sending
 * 2. Use an email service provider's API
 * 3. Call that endpoint from this function
 */

export const sendOrderConfirmationEmail = async (orderDetails) => {
  const { orderNumber, items, customerInfo, total, date, time } = orderDetails;

  const emailData = {
    to: customerInfo.email,
    subject: `Order Confirmation #${orderNumber} - Zeina's Catering`,
    html: generateEmailHTML(orderDetails),
    text: generateEmailText(orderDetails)
  };

  // In production, you would make an API call to your backend:
  /*
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailData)
    });

    if (response.ok) {
      console.log('Order confirmation email sent successfully');
    } else {
      console.error('Failed to send order confirmation email');
    }
  } catch (error) {
    console.error('Error sending email:', error);
  }
  */

  // For demo purposes, log the email details
  console.log('📧 Order Confirmation Email');
  console.log('================================');
  console.log('To:', emailData.to);
  console.log('Subject:', emailData.subject);
  console.log('================================');
  console.log(emailData.text);
  console.log('================================');

  return true;
};

const generateEmailHTML = (orderDetails) => {
  const { orderNumber, items, customerInfo, total, date, time } = orderDetails;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #4CAF50, #2d7a30); color: white; padding: 20px; text-align: center; }
        .content { background: #ffffff; padding: 20px; }
        .order-details { background: #f9f9f9; padding: 15px; margin: 20px 0; border-radius: 5px; }
        .item { padding: 10px 0; border-bottom: 1px solid #ddd; }
        .total { font-size: 1.2em; font-weight: bold; color: #C94545; margin-top: 15px; padding-top: 15px; border-top: 2px solid #ddd; }
        .footer { background: #f9f9f9; padding: 15px; text-align: center; font-size: 0.9em; color: #666; }
        .warning { background: #fff3cd; border: 1px solid #ffc107; color: #856404; padding: 15px; border-radius: 5px; margin: 15px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Zeina's Catering</h1>
          <p>Order Confirmation</p>
        </div>
        <div class="content">
          <h2>Thank You for Your Order!</h2>
          <p>Your order has been confirmed and will be prepared with care.</p>

          <div class="order-details">
            <p><strong>Order Number:</strong> ${orderNumber}</p>
            <p><strong>Date:</strong> ${date} at ${time}</p>
            <p><strong>Name:</strong> ${customerInfo.firstName} ${customerInfo.lastName}</p>
            <p><strong>Email:</strong> ${customerInfo.email}</p>
            <p><strong>Phone:</strong> ${customerInfo.phone}</p>
            ${customerInfo.deliveryMethod === 'delivery' ? `
              <p><strong>Delivery Address:</strong><br>
              ${customerInfo.address}<br>
              ${customerInfo.city}, ${customerInfo.state} ${customerInfo.zipCode}</p>
            ` : `
              <p><strong>Pickup:</strong> We'll notify you when your order is ready!</p>
            `}
          </div>

          <h3>Order Items:</h3>
          ${items.map(item => `
            <div class="item">
              <strong>${item.name}</strong> × ${item.quantity}<br>
              $${(item.price * item.quantity).toFixed(2)}
            </div>
          `).join('')}

          <div class="total">
            Total: $${total.toFixed(2)}
          </div>

          <div class="warning">
            <strong>❄️ Important Storage Instructions:</strong><br>
            Keep all items frozen at 0°F (-18°C) until ready to cook. Follow the storage and cooking instructions on each product.
          </div>

          <p>If you have any questions about your order, please don't hesitate to contact us.</p>
        </div>
        <div class="footer">
          <p>&copy; 2026 Zeina's Catering. All rights reserved.</p>
          <p>Atlanta, GA | info@zeinascatering.com</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const generateEmailText = (orderDetails) => {
  const { orderNumber, items, customerInfo, total, date, time } = orderDetails;

  return `
ZEINA'S CATERING - ORDER CONFIRMATION

Thank you for your order!

Order Number: ${orderNumber}
Date: ${date} at ${time}

CUSTOMER INFORMATION
Name: ${customerInfo.firstName} ${customerInfo.lastName}
Email: ${customerInfo.email}
Phone: ${customerInfo.phone}

${customerInfo.deliveryMethod === 'delivery' ? `
DELIVERY ADDRESS
${customerInfo.address}
${customerInfo.city}, ${customerInfo.state} ${customerInfo.zipCode}
` : `
PICKUP
We'll notify you when your order is ready for pickup!
`}

ORDER ITEMS
${items.map(item => `${item.name} × ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`).join('\n')}

TOTAL: $${total.toFixed(2)}

IMPORTANT: Keep all items frozen at 0°F (-18°C) until ready to cook.

If you have any questions, please contact us at info@zeinascatering.com

© 2026 Zeina's Catering. All rights reserved.
Atlanta, GA
  `;
};
