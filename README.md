# 🍕 Foodies - Food Ordering Platform

A modern, responsive food ordering web application built with **React 19** and **Vite**. Browse delicious food items, manage your cart, place orders, and track them in real-time.

## ✨ Features

- **🔐 User Authentication**: Secure login and registration system
- **🍔 Browse Food Items**: Explore various food categories and items with detailed information
- **🛒 Shopping Cart**: Add/remove items, manage quantities with persistent storage
- **💳 Checkout & Payment**: Integrated Razorpay payment gateway for secure transactions
- **📦 Order Tracking**: View order history and track order status
- **📱 Responsive Design**: Fully responsive UI with Bootstrap for all devices
- **🔔 Real-time Notifications**: Toast notifications for user actions
- **📞 Contact Support**: Built-in contact page for customer support

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI Framework |
| **Vite** | Build tool & Dev server |
| **Bootstrap 5** | Responsive CSS framework |
| **React Router v7** | Client-side routing |
| **Axios** | API requests |
| **Razorpay** | Payment processing |
| **React Toastify** | Notifications |
| **ESLint** | Code quality |

## 📦 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header/         # Navigation header
│   ├── Menubar/        # Menu navigation
│   ├── Login/          # Login form component
│   ├── Register/       # Registration form component
│   ├── ExploreMenu/    # Food categories menu
│   ├── FoodDisplay/    # Food items grid display
│   ├── FoodItem/       # Individual food item card
│   └── ...
├── pages/              # Page components (routes)
│   ├── Home/           # Landing page
│   ├── ExploreFood/    # Food exploration page
│   ├── Cart/           # Shopping cart page
│   ├── PlaceOrder/     # Checkout page
│   ├── MyOrders/       # Order history
│   ├── FoodDetails/    # Food details page
│   └── Contact Us/     # Contact page
├── context/            # React context (State management)
│   └── StoreContext.jsx# Global app state
├── service/            # API & business logic
│   ├── authService.js  # Authentication API calls
│   ├── cartService.js  # Cart operations
│   └── foodService.js  # Food data API calls
├── util/               # Utility functions
│   ├── cartUtils.js    # Cart helper functions
│   └── constants.js    # App constants
└── assets/             # Static images & files
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd foodies
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file** (if needed for API)
   ```bash
   # Create .env file and add your API endpoints
   VITE_API_URL=your_api_url
   VITE_RAZORPAY_KEY=your_razorpay_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 📋 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Create optimized production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 🎯 Key Components

### Authentication
- **Login.jsx**: User login interface
- **Register.jsx**: New user registration

### Food Browsing
- **Header.jsx**: Top navigation with search/user menu
- **ExploreMenu.jsx**: Food category selection
- **FoodDisplay.jsx**: Grid view of food items
- **FoodItem.jsx**: Individual food card with add to cart

### Shopping & Orders
- **Cart.jsx**: Shopping cart management
- **PlaceOrder.jsx**: Order checkout and payment
- **MyOrders.jsx**: Order history and tracking

## 🔄 State Management

Uses **React Context API** (StoreContext.jsx) for centralized state:
- User authentication state
- Shopping cart items
- Food catalog data
- Order information

## 🌐 API Integration

Services located in `src/service/`:
- **authService.js**: Handle user login/signup
- **foodService.js**: Fetch food items and categories
- **cartService.js**: Manage cart operations

## 💳 Payment Integration

Integrated with **Razorpay** for secure payment processing:
- One-click payments
- Multiple payment methods
- Secure transaction handling

## 📱 Responsive Design

- **Mobile-first approach** with Bootstrap grid
- Fully responsive on all screen sizes
- Touch-friendly interface

## 🐛 Troubleshooting

### Port already in use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Clear node_modules
```bash
rm -r node_modules
npm install
```

### Build fails
```bash
npm run lint  # Check for linting errors
npm run build # Try rebuilding
```

## 📝 Code Style

This project uses **ESLint** for code quality. Before committing:
```bash
npm run lint
```

## 🤝 Contributing

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make changes and test locally
3. Ensure linting passes: `npm run lint`
4. Commit with clear messages
5. Push and create a pull request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 📞 Support

For issues, questions, or feedback, please:
- Open an issue on GitHub
- Contact us via the Contact Us page in the app
- Check existing documentation

---

**Happy Coding! 🎉**
