# Zeina's Catering - Frozen Middle Eastern Foods E-commerce

A full-featured e-commerce website for selling frozen Middle Eastern foods with shopping cart, checkout, and payment processing.

## Features

- 🛒 Product catalog with categories
- 🔍 Detailed product pages with ingredients and storage instructions
- 📦 Real-time inventory tracking
- 🛒 Shopping cart with quantity management
- 💰 $50 minimum order requirement
- 🚚 Delivery ($10) or Pickup options (Atlanta area)
- 💳 Stripe payment integration with Apple Pay and Google Pay support
- 📧 Email order confirmations
- 📱 Fully responsive design
- 🎨 Custom branding with colors from Zeina's Catering logo

## Products

- Kibbe - Traditional Lebanese bulgur and meat croquettes
- Shish Barak - Small meat dumplings in creamy yogurt sauce
- Grape Leaves (Warak Enab) - Stuffed with rice and herbs
- Meat Sambousak - Crispy pastries with spiced ground meat
- Cheese Sambousak - Golden pastries with cheese blend
- Spinach Fatayer - Triangle pastries with spinach and sumac
- Kousa Mahshi - Stuffed zucchini
- Mujadara - Lentils and rice with caramelized onions

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd firstrepo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Stripe Integration Setup

To enable real payment processing:

1. Sign up for a Stripe account at [stripe.com](https://stripe.com)

2. Get your Stripe publishable key from the Stripe Dashboard

3. Replace the placeholder in `src/components/StripePayment.js`:
```javascript
const stripePromise = loadStripe('pk_test_YOUR_PUBLISHABLE_KEY');
```

4. Set up a backend API to create payment intents (required for production)

5. Uncomment the real Stripe implementation code in `StripePayment.js`

## Email Confirmation Setup

To enable real email confirmations:

1. Choose an email service provider (SendGrid, Mailgun, AWS SES, or EmailJS)

2. Set up a backend API endpoint for sending emails

3. Update `src/utils/emailService.js` with your API endpoint

4. Uncomment the API call code in the `sendOrderConfirmationEmail` function

## Project Structure

```
firstrepo/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ProductCatalog.js      # Product grid display
│   │   ├── ProductDetail.js       # Product modal with details
│   │   ├── CartSidebar.js         # Shopping cart sidebar
│   │   ├── Checkout.js            # Checkout form
│   │   ├── StripePayment.js       # Payment processing
│   │   └── OrderConfirmation.js   # Order success page
│   ├── data/
│   │   └── products.js            # Product data
│   ├── utils/
│   │   └── emailService.js        # Email functionality
│   ├── App.js                     # Main app component
│   ├── App.css                    # Styles with branding colors
│   └── index.js                   # React entry point
├── package.json
└── README.md
```

## Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`

Builds the app for production to the `build` folder

### `npm test`

Launches the test runner

## Customization

### Colors

The app uses colors from the Zeina's Catering logo. To customize, edit the CSS variables in `src/App.css`:

```css
:root {
  --primary-green: #4CAF50;
  --dark-green: #2d7a30;
  --orange: #FF9800;
  --red: #C94545;
  /* ... more colors */
}
```

### Products

To add or modify products, edit `src/data/products.js`

### Delivery Settings

To change the minimum order or delivery fee, edit the values in:
- `src/components/CartSidebar.js` (minimum order check)
- `src/components/Checkout.js` (delivery fee)

## Production Deployment

Before deploying to production:

1. ✅ Set up real Stripe integration with backend
2. ✅ Configure email service
3. ✅ Add environment variables for API keys
4. ✅ Set up a proper backend for payment processing
5. ✅ Add user authentication (optional)
6. ✅ Implement order management dashboard
7. ✅ Add SSL certificate for secure transactions
8. ✅ Set up analytics (Google Analytics, etc.)

## Technologies Used

- React 18
- Stripe Payment Platform
- CSS3 with CSS Variables
- React Hooks (useState, useEffect)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2026 Zeina's Catering. All rights reserved.

## Contact

For questions or support, contact: info@zeinascatering.com
