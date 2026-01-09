import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';

// NOTE: Replace with your actual Stripe publishable key
// For demo purposes, this is a placeholder
const stripePromise = loadStripe('pk_test_YOUR_PUBLISHABLE_KEY');

function PaymentForm({ amount, onSuccess, onBack }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    // In a real implementation, you would:
    // 1. Create a payment intent on your server
    // 2. Confirm the payment with Stripe
    // 3. Handle the response

    // For demo purposes, we'll simulate a successful payment
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess({
        id: `pi_demo_${Date.now()}`,
        status: 'succeeded'
      });
    }, 2000);

    // Real Stripe implementation would look like this:
    /*
    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + '/confirmation',
        },
        redirect: 'if_required'
      });

      if (error) {
        setErrorMessage(error.message);
        setIsProcessing(false);
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        onSuccess(paymentIntent);
      }
    } catch (err) {
      setErrorMessage('An unexpected error occurred.');
      setIsProcessing(false);
    }
    */
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="checkout-form">
        <div className="form-section">
          <h3>Payment Method</h3>
          <p style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
            💳 Demo Mode: Payment processing is simulated. In production, this would use Stripe with support for credit cards, Apple Pay, and Google Pay.
          </p>

          {/* In production, uncomment this and remove the demo notice */}
          {/* <PaymentElement /> */}

          <div style={{
            background: '#f9f9f9',
            padding: '2rem',
            borderRadius: '8px',
            border: '2px dashed var(--border)',
            textAlign: 'center'
          }}>
            <p style={{ marginBottom: '1rem', fontWeight: '600' }}>
              🔒 Secure Payment via Stripe
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '1rem' }}>
              Supports: Credit Cards, Apple Pay, Google Pay
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
              Total Amount: <strong style={{ fontSize: '1.2rem', color: 'var(--red)' }}>
                ${amount.toFixed(2)}
              </strong>
            </p>
          </div>

          {errorMessage && (
            <div style={{
              background: '#fee',
              border: '1px solid #fcc',
              color: '#c33',
              padding: '1rem',
              borderRadius: '6px',
              marginTop: '1rem'
            }}>
              {errorMessage}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={onBack}
            disabled={isProcessing}
            style={{ flex: 1 }}
          >
            ← Back
          </button>
          <button
            type="submit"
            className="place-order-btn"
            disabled={!stripe || isProcessing}
            style={{ flex: 2 }}
          >
            {isProcessing ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
          </button>
        </div>
      </div>
    </form>
  );
}

function StripePayment({ amount, onSuccess, onBack }) {
  // In production, you would fetch the client secret from your server
  const options = {
    mode: 'payment',
    amount: Math.round(amount * 100), // Stripe expects amount in cents
    currency: 'usd',
    // Appearance customization
    appearance: {
      theme: 'stripe',
      variables: {
        colorPrimary: '#4CAF50',
      },
    },
  };

  return (
    <Elements stripe={stripePromise} options={options}>
      <PaymentForm amount={amount} onSuccess={onSuccess} onBack={onBack} />
    </Elements>
  );
}

export default StripePayment;
