import React, { useEffect } from 'react';
import { sendOrderConfirmationEmail } from '../utils/emailService';

function OrderConfirmation({ orderDetails, onContinueShopping }) {
  useEffect(() => {
    // Send confirmation email when order is confirmed
    if (orderDetails) {
      sendOrderConfirmationEmail(orderDetails);
    }
  }, [orderDetails]);

  if (!orderDetails) {
    return null;
  }

  const { orderNumber, items, customerInfo, total, date, time } = orderDetails;

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>
        <h2>Order Confirmed!</h2>
        <p className="order-number">Order #{orderNumber}</p>

        <div className="confirmation-details">
          <h3>Order Details</h3>
          <p><strong>Date:</strong> {date} at {time}</p>
          <p><strong>Name:</strong> {customerInfo.firstName} {customerInfo.lastName}</p>
          <p><strong>Email:</strong> {customerInfo.email}</p>
          <p><strong>Phone:</strong> {customerInfo.phone}</p>

          {customerInfo.deliveryMethod === 'delivery' ? (
            <>
              <p><strong>Delivery Address:</strong></p>
              <p>{customerInfo.address}</p>
              <p>{customerInfo.city}, {customerInfo.state} {customerInfo.zipCode}</p>
            </>
          ) : (
            <p><strong>Pickup:</strong> We'll notify you when your order is ready for pickup!</p>
          )}

          {customerInfo.specialInstructions && (
            <p><strong>Special Instructions:</strong> {customerInfo.specialInstructions}</p>
          )}
        </div>

        <div className="confirmation-details">
          <h3>Items Ordered</h3>
          {items.map(item => (
            <p key={item.id}>
              {item.name} × {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
            </p>
          ))}
          <p style={{
            marginTop: '1rem',
            paddingTop: '1rem',
            borderTop: '2px solid var(--border)',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: 'var(--red)'
          }}>
            <strong>Total:</strong> ${total.toFixed(2)}
          </p>
        </div>

        <div className="confirmation-details" style={{ background: '#e8f5e9' }}>
          <h3>📧 Confirmation Email Sent</h3>
          <p>
            A confirmation email has been sent to <strong>{customerInfo.email}</strong> with your order details.
          </p>
          <p style={{ marginTop: '1rem' }}>
            ❄️ <strong>Important:</strong> Keep all items frozen at 0°F (-18°C) until ready to cook.
          </p>
        </div>

        <div className="confirmation-actions">
          <button className="btn-primary" onClick={onContinueShopping}>
            Continue Shopping
          </button>
          <button
            className="btn-secondary"
            onClick={() => window.print()}
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
