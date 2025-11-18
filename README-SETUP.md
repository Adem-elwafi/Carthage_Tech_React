# Carthage Tech Frontend - Setup Guide

## 🚀 Quick Start

### 1. Installation
The project is already initialized with Vite + React + TypeScript and dependencies are installed.

If you need to reinstall dependencies:
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will start at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm preview
```

## 📁 Project Structure

```
carthage-tech-frontend/
├── src/
│   ├── api/
│   │   └── client.ts           # API client with fetch
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── Footer.tsx          # Footer component
│   │   ├── ProductCard.tsx     # Product display card
│   │   ├── FilterBar.tsx       # Filters for products
│   │   └── CartItem.tsx        # Cart item component
│   ├── context/
│   │   └── CartContext.tsx     # Cart state management
│   ├── pages/
│   │   ├── Home.tsx            # Home page with brand story
│   │   ├── Products.tsx        # Products listing with filters
│   │   ├── ProductDetails.tsx  # Single product details
│   │   ├── Cart.tsx            # Shopping cart
│   │   ├── Checkout.tsx        # Checkout form
│   │   ├── Login.tsx           # Login page
│   │   ├── Register.tsx        # Registration page
│   │   └── AdminDashboard.tsx  # Admin dashboard
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── App.tsx                 # Main app with routing
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
└── package.json
```

## 🎨 Theme Colors

- **Header Background**: `#0D1B2A` (Dark blue)
- **Gold Accents**: `#C19A6B` (Gold)
- **Background**: `#ffffff` (White)
- **Text**: `#333333` (Dark gray)

## 🔌 API Configuration

The API base URL is configured in `src/api/client.ts`:

```typescript
const API_BASE_URL = 'http://localhost:8000/api';
```

### Change this to your PHP backend URL before deployment.

## 📡 API Endpoints

The application expects these PHP API endpoints:

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:slug` - Get product by slug

### Authentication
- `POST /api/auth/login` - Login
  ```json
  { "email": "user@example.com", "password": "password" }
  ```
- `POST /api/auth/register` - Register new user
  ```json
  { "name": "User Name", "email": "user@example.com", "password": "password" }
  ```

### Cart & Orders
- `GET /api/cart` - Get user's cart (requires Bearer token)
- `POST /api/cart` - Add to cart (requires Bearer token)
- `POST /api/orders` - Create order (requires Bearer token)

## 🔐 Authentication

The app uses Bearer token authentication stored in `localStorage`:
- Token is saved after login/register
- Token is sent with all authenticated requests in the `Authorization` header
- Token is cleared on logout

## ✨ Features Implemented

### Home Page
- Brand story: "Le premier fabricant tunisien d'ordinateurs — Carthage Tech"
- Feature highlights
- Call-to-action buttons

### Products Page
- Filter by category
- Filter by price range
- Pagination (12 products per page)
- Product grid display

### Product Details
- Full product information
- Add to cart functionality
- Quantity selector
- Stock availability check

### Shopping Cart
- View all cart items
- Update quantities
- Remove items
- Cart summary with totals
- Persistent cart (localStorage)

### Checkout
- Shipping information form
- Order summary
- Order submission to API

### Authentication
- Login page
- Registration page
- Protected routes
- Token management

### Admin Dashboard
- Basic admin interface
- Statistics display
- Management buttons

## 🛠 Development Notes

### Cart Management
Cart state is managed using React Context and persists to localStorage.

### Routing
All routes are configured in `App.tsx` using React Router v6.

### Styling
Each component has its own CSS file with scoped styles following the theme colors.

### TypeScript
All types are defined in `src/types/index.ts` for consistency.

## 📦 Dependencies

- **react**: ^18.3.1
- **react-dom**: ^18.3.1
- **react-router-dom**: ^7.1.1
- **typescript**: ^5.6.2
- **vite**: ^6.0.1

## 🚀 Deployment

1. Update API base URL in `src/api/client.ts`
2. Build the project: `npm run build`
3. Deploy the `dist/` folder to your hosting service

## 📝 Next Steps

1. Connect to your PHP backend API
2. Test all API endpoints
3. Add product images
4. Customize content and branding
5. Add error handling
6. Implement loading states
7. Add form validation
8. Test authentication flow
9. Deploy to production

## 🐛 Troubleshooting

### Port already in use
If port 5173 is in use, Vite will automatically try the next available port.

### API Connection Errors
Make sure your PHP backend is running and the CORS headers are properly configured.

### Authentication Issues
Check that the Bearer token is being sent correctly and your PHP backend validates it.

## 📞 Support

For issues or questions, refer to the documentation:
- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/)
