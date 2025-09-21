# eCommerce App

A simple and modern eCommerce application built with ReactJS featuring product browsing, shopping cart, checkout, and payment processing.

## Features

- 🛍️ **Product Page**: Browse and add products to cart
- 🛒 **Shopping Cart**: Manage cart items with quantity controls
- 📋 **Checkout Page**: Customer information and order summary
- 💳 **Payment Page**: Secure payment form with order confirmation
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Clean and intuitive user interface

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── ProductPage.js          # Main product listing page
│   ├── ProductPage.css
│   ├── CheckoutPage.js         # Shopping cart and checkout
│   ├── CheckoutPage.css
│   ├── PaymentPage.js          # Payment processing
│   └── PaymentPage.css
├── context/
│   └── CartContext.js          # Cart state management
├── data/
│   └── products.js             # Sample product data
├── App.js                      # Main app component with routing
├── App.css
├── index.js                    # App entry point
└── index.css                   # Global styles
```

## Technologies Used

- **React 18** - Frontend framework
- **React Router DOM** - Client-side routing
- **React Context API** - State management
- **CSS3** - Styling with modern features
- **Responsive Design** - Mobile-first approach

## Features Overview

### Product Page
- Displays all available products
- Product images, names, descriptions, and prices
- Add to cart functionality
- Real-time cart counter

### Checkout Page
- Customer information form
- Shopping cart with quantity controls
- Order summary with totals
- Form validation

### Payment Page
- Secure payment form
- Card number formatting
- Order confirmation
- Customer and order details

## Customization

### Adding New Products
Edit `src/data/products.js` to add or modify products:

```javascript
{
  id: 7,
  name: "New Product",
  price: 99.99,
  image: "image-url",
  description: "Product description",
  category: "Category"
}
```

### Styling
- Global styles: `src/index.css`
- Component-specific styles: `src/components/*.css`
- App-wide styles: `src/App.css`

## Future Enhancements

- User authentication
- Product search and filtering
- Product categories
- Order history
- Real payment integration
- Admin dashboard
- Product reviews and ratings

## License

This project is open source and available under the [MIT License](LICENSE).
