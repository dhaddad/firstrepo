import React, { useState } from 'react';
import StripePayment from './StripePayment';

function Checkout({ cart, total, onPlaceOrder, onBack }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Atlanta',
    state: 'GA',
    zipCode: '',
    deliveryMethod: 'delivery',
    specialInstructions: ''
  });

  const [showPayment, setShowPayment] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentIntent) => {
    onPlaceOrder({
      ...formData,
      paymentId: paymentIntent.id,
      paymentStatus: paymentIntent.status
    });
  };

  const deliveryFee = formData.deliveryMethod === 'delivery' ? 10 : 0;
  const finalTotal = total + deliveryFee;

  if (showPayment) {
    return (
      <div className="checkout-container">
        <h2>Complete Your Payment</h2>
        <StripePayment
          amount={finalTotal}
          onSuccess={handlePaymentSuccess}
          onBack={() => setShowPayment(false)}
        />
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Contact Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Delivery Method</h3>
            <div className="radio-group">
              <div className="radio-option">
                <input
                  type="radio"
                  id="delivery"
                  name="deliveryMethod"
                  value="delivery"
                  checked={formData.deliveryMethod === 'delivery'}
                  onChange={handleInputChange}
                />
                <label htmlFor="delivery">Delivery ($10.00)</label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="pickup"
                  name="deliveryMethod"
                  value="pickup"
                  checked={formData.deliveryMethod === 'pickup'}
                  onChange={handleInputChange}
                />
                <label htmlFor="pickup">Pickup (Free)</label>
              </div>
            </div>
          </div>

          {formData.deliveryMethod === 'delivery' && (
            <div className="form-section">
              <h3>Delivery Address</h3>
              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          <div className="form-section">
            <h3>Special Instructions</h3>
            <div className="form-group">
              <textarea
                name="specialInstructions"
                value={formData.specialInstructions}
                onChange={handleInputChange}
                rows="4"
                placeholder="Any special instructions for your order? (Optional)"
              />
            </div>
          </div>

          <button type="submit" className="place-order-btn">
            Continue to Payment
          </button>
        </form>

        <div className="order-summary">
          <h3>Order Summary</h3>
          {cart.map(item => (
            <div key={item.id} className="summary-item">
              <div className="summary-item-header">
                <h4>{item.name}</h4>
                <span className="summary-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
              <p>Quantity: {item.quantity} × ${item.price.toFixed(2)}</p>
            </div>
          ))}

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>{formData.deliveryMethod === 'delivery' ? 'Delivery:' : 'Pickup:'}</span>
              <span>{deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : 'Free'}</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
