# DTack Ecommerce

A full-stack ecommerce application built with Next.js, MongoDB, NextAuth, and Stripe. Features product browsing by categories, user authentication, cart management, and secure checkout.

## Features

- **Product Categories**: Books, Clothing (Women/Men/Kids), Accessories (Earrings), Electronics, Footwear, Home, Wearables
- **User Authentication**: Signup and login with NextAuth and MongoDB
- **Cart Management**: Add to cart, update quantities, remove items
- **Stripe Checkout**: Secure payment processing
- **Responsive Design**: Built with Tailwind CSS
- **Scalable Backend**: MongoDB for data storage

## Setup

1. **Clone the repository** and install dependencies:
   ```bash
   npm install
   ```

2. **Environment Variables**: Create a `.env.local` file with:
   ```
   MONGODB_URI="your-mongodb-connection-string"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-nextauth-secret"
   STRIPE_SECRET_KEY="your-stripe-secret-key"
   ```

3. **Seed the Database**: Populate MongoDB with sample products:
   ```bash
   npm run seed
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Routes

- `GET /api/products` - Fetch products (optional query params: `category`, `subcategory`, `id`)
- `POST /api/auth/signup` - User registration
- `POST /api/checkout` - Create Stripe checkout session
- `POST /api/seed` - Seed database with sample products

## Database Schema

### Products Collection
```json
{
  "id": "string",
  "name": "string",
  "price": "number",
  "image": "string",
  "description": "string",
  "rating": "number",
  "category": "string",
  "subcategory": "string (optional)"
}
```

### Users Collection
```json
{
  "name": "string",
  "email": "string",
  "password": "string (hashed)"
}
```

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

Ensure your MongoDB and Stripe accounts are configured for production.

## Technologies Used

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Database**: MongoDB
