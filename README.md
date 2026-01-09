# Plant Nursery Online Shopping Website

A full-stack e-commerce application for buying and selling plants online in India with payment integration, QR codes, and invoicing capabilities.

## Features

- 🌱 **Product Catalog** - Browse a variety of indoor and outdoor plants in Indian Rupees (₹)
- 🛒 **Shopping Cart** - Add/remove items, manage quantities
- 👤 **User Authentication** - Register and login functionality with JWT tokens
- 💳 **Payment Integration** - Razorpay payment gateway with QR code support
- 📦 **Order Management** - Checkout, tracking, and order history
- 📄 **Invoice Generation** - Auto-generated PDF invoices for orders
- 🔐 **QR Code Payments** - Dynamic QR codes for payment processing
- 🔒 **Secure Backend** - Node.js/Express API with SQLite database
- 📱 **Responsive Design** - Mobile-friendly interface

## Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript (Vanilla)
- Responsive grid layout
- QRCode.js library for QR code generation

**Backend:**
- Node.js
- Express.js
- SQLite3 database
- PDFKit for invoice generation
- Razorpay payment API integration

**Authentication & Security:**
- JWT (JSON Web Tokens) for secure API access
- bcryptjs for password hashing
- CORS enabled for cross-origin requests

## Installation

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   - Create a `.env` file with required variables:
   ```
   PORT=3000
   JWT_SECRET=your_secret_key_here
   RAZORPAY_KEY_ID=your_razorpay_key
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   ```

3. **Start the Server:**
   ```bash
   npm start
   ```
   - Development mode with auto-reload: `npm run dev`

4. **Access the Application:**
   - Open `http://localhost:3000` in your browser

## Project Structure & File Details

### Root Level Files

- **server.js** - Main Express server file that initializes the application, configures middleware (CORS, body-parser), sets up all API routes, and starts the HTTP server on port 3000. Includes health check endpoint and error handling middleware.

- **package.json** - Node.js project configuration file containing project metadata, scripts (start, dev), and all npm dependencies including express, sqlite3, jsonwebtoken, bcryptjs, pdfkit, qrcode, and body-parser.

- **Procfile** - Deployment configuration file for Heroku/similar platforms to specify how to run the application.

- **test-api.js** - API testing utility file for validating endpoints during development.

### Configuration Directory (`config/`)

- **database.js** (230 lines) - SQLite database initialization and connection handler. Creates tables for users, products, cart, orders, payments, and invoices. Initializes sample plant data with properties like name, description, category, difficulty level, and price in Indian Rupees.

- **payment.js** - Razorpay payment gateway configuration with API credentials and payment processing setup.

### Routes Directory (`routes/`)

- **products.js** (71 lines) - Product API endpoints handling GET requests for all products with filtering (by category, difficulty, price range, search term) and individual product retrieval by ID.

- **auth.js** (124 lines) - Authentication endpoints for user registration, login, profile retrieval, and profile updates. Implements password hashing with bcryptjs and JWT token generation for secure sessions.

- **cart.js** - Shopping cart management endpoints for adding items, updating quantities, removing items, and clearing the cart. Requires JWT authentication.

- **orders.js** - Order management endpoints for creating orders from cart items, retrieving user's order history, and fetching individual order details.

- **payments.js** - Payment processing endpoints integrating with Razorpay. Handles payment verification and webhook callbacks for transaction confirmation.

- **invoices.js** - Invoice management endpoints for generating and retrieving PDF invoices associated with orders.

- **qrcode.js** - QR code generation endpoints for payment QR codes containing order/payment information in a scannable format.

### Public Directory (`public/`)

- **index.html** - Main frontend HTML file containing the complete UI structure for the plant nursery shop including navigation, product catalog, shopping cart, checkout, login/registration forms, and invoice/QR code sections.

- **styles.css** - Complete CSS styling for the application with responsive design, grid layouts for product catalog, form styling, modal dialogs, and mobile-friendly breakpoints. Supports themes for dark and light modes.

- **app.js** - Frontend JavaScript application file handling all client-side logic including:
  - Product fetching and filtering
  - Shopping cart management
  - User authentication and token handling
  - API communication with backend endpoints
  - QR code generation and display
  - Invoice retrieval and display
  - Form validation and user interactions

### Services Directory (`services/`)

- **invoiceService.js** (190 lines) - PDF invoice generation service using PDFKit library. Creates professional invoices with order details, customer information, itemized products, total amount, payment method, and QR code for payment verification. Saves invoices to the `invoices/` directory.

- **paymentService.js** - Payment processing service handling Razorpay API calls, payment verification, transaction logging, and payment status updates in the database.

### Data Directory (`data/`)

- **plants.db** - SQLite database file storing all application data including users, products, cart items, orders, payments, and invoices (created automatically on first run).

### Invoices Directory (`invoices/`)

- **[Generated PDF invoices]** - Directory where auto-generated invoice PDFs are stored with naming convention `invoice_{orderId}_{timestamp}.pdf`.

## Database Schema

### Users Table
- id (Primary Key)
- email (Unique)
- password (Hashed)
- firstName, lastName
- createdAt timestamp

### Products Table
- id (Primary Key)
- name, description
- category (indoor/outdoor/succulents, etc.)
- difficulty (easy/medium/hard)
- price (in INR)
- imageUrl
- quantity (stock)

### Cart Table
- id (Primary Key)
- userId (Foreign Key)
- productId (Foreign Key)
- quantity
- addedAt timestamp

### Orders Table
- id (Primary Key)
- userId (Foreign Key)
- totalAmount
- status (pending/confirmed/shipped/delivered)
- paymentMethod
- shippingAddress
- createdAt timestamp

### Payments Table
- id (Primary Key)
- orderId (Foreign Key)
- razorpayPaymentId
- razorpayOrderId
- amount
- status (pending/success/failed)
- transactionId

### Invoices Table
- id (Primary Key)
- orderId (Foreign Key)
- pdfPath
- generatedAt timestamp

## API Endpoints

### Products (`/api/products`)
- `GET /` - Get all products with optional filters (category, difficulty, minPrice, maxPrice, search)
- `GET /:id` - Get single product by ID
- `GET /categories/list` - Get all available product categories

### Authentication (`/api/auth`)
- `POST /register` - Register new user (email, password, firstName, lastName)
- `POST /login` - Login user and receive JWT token
- `GET /profile` - Get current user profile (requires token)
- `PUT /profile` - Update user profile (requires token)

### Shopping Cart (`/api/cart`)
- `GET /` - Get all cart items for logged-in user (requires token)
- `POST /add` - Add item to cart (requires token)
- `PUT /:cartId` - Update item quantity (requires token)
- `DELETE /:cartId` - Remove item from cart (requires token)
- `DELETE /` - Clear entire cart (requires token)

### Orders (`/api/orders`)
- `POST /checkout` - Create order from cart items (requires token)
- `GET /` - Get user's order history (requires token)
- `GET /:orderId` - Get specific order details (requires token)

### Payments (`/api/payments`)
- `POST /create` - Create Razorpay payment order
- `POST /verify` - Verify payment and confirm order
- `GET /status/:orderId` - Check payment status for order

### Invoices (`/api/invoices`)
- `POST /generate/:orderId` - Generate PDF invoice for order
- `GET /:invoiceId` - Download generated invoice
- `GET /order/:orderId` - Get invoice for specific order

### QR Codes (`/api/qrcode`)
- `POST /generate` - Generate payment QR code
- `GET /:qrcodeId` - Retrieve QR code image/data

## Sample Data

The database is automatically populated with sample plants on first initialization:
- Monstera Deliciosa - ₹1,499 (Indoor, Medium difficulty)
- Pothos Golden - ₹999 (Indoor, Easy)
- Fiddle Leaf Fig - ₹1,999 (Indoor, Hard)
- Snake Plant - ₹1,299 (Indoor, Easy)
- And more indoor, outdoor, and succulent varieties

## Payment Integration (Razorpay)

The application integrates Razorpay payment gateway for secure online transactions:
- Supports INR (Indian Rupee) currency
- QR code generation for payment verification
- Webhook support for payment confirmation
- Order tracking after payment
- Automatic invoice generation on successful payment

## Security Features

- JWT-based authentication for API endpoints
- bcryptjs password hashing (10 rounds)
- CORS enabled for secure cross-origin requests
- Input validation on all API endpoints
- Secure payment verification with Razorpay
- Protected routes requiring valid authentication tokens

## Deployment

The application can be deployed to Heroku or similar platforms using the Procfile configuration. Ensure environment variables are set for production use.
- Peace Lily - ₹1,399
- Orchid Collection - ₹1,799
- Succulents Mix - ₹899
- Rubber Plant - ₹1,599

## Features Guide

### Shopping
1. Browse plants by category, difficulty level, or search
2. Click "Add to Cart" to purchase items
3. View cart to review and modify quantities

### User Account
1. Register for a new account
2. Login with email and password
3. View and update profile information
4. Track all orders

### Checkout
1. Add items to cart
2. Proceed to cart section
3. Enter shipping address
4. Click "Checkout" to complete order
5. Order confirmation with ID

## Database Schema

**Users Table:** Stores user account information
**Products Table:** Contains plant details with care information
**Cart Table:** Tracks shopping cart items per user
**Orders Table:** Stores order history
**OrderItems Table:** Details of items in each order

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Email notifications
- Product reviews and ratings
- Wishlist functionality
- Admin dashboard
- Inventory management
- Real-time notifications

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues or questions, please create an issue in the repository.

---

🌱 Happy Gardening! 🌱
