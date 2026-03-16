# ShopHub - React Native eCommerce Mobile App

A complete, production-ready eCommerce mobile application built with React Native and Expo. Features product browsing, shopping cart, checkout flow, and user authentication.

## Features

### Core Features
- **Product Browsing**: Browse products with detailed information, ratings, and reviews
- **Search & Filter**: Full-text search and category filtering
- **Shopping Cart**: Add/remove items with quantity controls and persistent storage
- **Checkout Flow**: Multi-step checkout with address and payment information
- **User Authentication**: Sign up, login, and logout functionality
- **Order Management**: Track order history and status

### Technical Highlights
- **State Management**: Context API for cart and authentication
- **Data Persistence**: AsyncStorage for cart persistence and local orders
- **Navigation**: React Navigation with bottom tabs and stack navigators
- **Typography**: Inter font family with semantic sizing
- **Responsive Design**: Mobile-first design that works on all screen sizes

## Project Structure

```
ecommerce-mobile/
├── src/
│   ├── screens/           # Screen components
│   │   ├── auth/         # Login and signup screens
│   │   ├── home/         # Home screen with product listing
│   │   ├── categories/   # Category browsing
│   │   ├── products/     # Product details
│   │   ├── cart/         # Shopping cart
│   │   ├── checkout/     # Checkout and confirmation
│   │   └── profile/      # User profile
│   ├── components/        # Reusable components
│   ├── context/          # Context providers (Cart, Auth)
│   ├── navigation/       # Navigation setup
│   ├── data/            # Product data and utilities
│   ├── types/           # TypeScript type definitions
│   └── App.tsx          # Root component
├── assets/              # Images, fonts, etc.
├── app.json            # Expo configuration
├── package.json        # Dependencies
└── tsconfig.json       # TypeScript configuration
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Expo CLI (`npm install -g expo-cli`)
- npm or yarn

### Steps

1. **Navigate to the project directory**
   ```bash
   cd ecommerce-mobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Add fonts** (Optional but recommended)
   - Place Inter font files in `assets/fonts/`:
     - `Inter-Regular.otf`
     - `Inter-SemiBold.otf`
     - `Inter-Bold.otf`
   - If fonts are not available, the app will use system fonts

4. **Start the development server**
   ```bash
   npm start
   # or
   pnpm start
   ```

5. **Open on device**
   - **iOS**: Press `i` in the terminal
   - **Android**: Press `a` in the terminal
   - **Web**: Press `w` in the terminal
   - **Scan QR code**: Use Expo Go app

## Usage

### Default Demo Credentials
- **Email**: demo@example.com
- **Password**: password123

### Key Flows

1. **Authentication**
   - Sign up with email and password
   - Log in with credentials
   - Demo account available for testing

2. **Shopping**
   - Browse products on Home screen
   - Search by product name
   - Filter by category
   - View detailed product information

3. **Cart Management**
   - Add items to cart (quantity adjustable)
   - View cart contents
   - Remove items
   - Persistent cart storage

4. **Checkout**
   - Enter shipping address
   - Select payment method
   - Complete order
   - View order confirmation

5. **Profile Management**
   - View user information
   - See order history
   - Access support options
   - Logout

## Data & State Management

### Context Providers
- **CartContext**: Manages shopping cart state with AsyncStorage persistence
- **AuthContext**: Handles user authentication with local storage

### Hooks
- `useCart()`: Access cart functionality
- `useAuth()`: Access authentication functionality

### Local Storage
- **Cart**: Stored in AsyncStorage as `shophub_cart`
- **User**: Stored in AsyncStorage as `shophub_user`
- **Users Database**: Stored in AsyncStorage as `shophub_users`

## Customization

### Add New Products
Edit `src/data/products.ts` to add new products to the catalog.

### Modify Colors & Styling
Colors are hardcoded in components. To create a theme system:
1. Create a `src/theme.ts` file with color definitions
2. Import and use colors throughout components

### Integrate Real Backend
Replace AsyncStorage operations in Context files with API calls:
- Replace product fetch with API call
- Integrate real authentication endpoint
- Connect to real order management system

## Product Data Structure

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  inStock: boolean;
  specs?: { [key: string]: string };
}
```

## Performance Tips

1. **Optimize Images**: Use lightweight image formats and CDN
2. **Lazy Loading**: Implement FlatList for large product lists (already done)
3. **Cache Products**: Cache product data to reduce API calls
4. **Navigation**: Use `animationEnabled: false` for faster transitions

## Future Enhancements

- [ ] Real backend API integration
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Push notifications
- [ ] Wishlist feature
- [ ] Product reviews and ratings submission
- [ ] Multiple payment methods
- [ ] Order tracking with real-time updates
- [ ] Social sharing
- [ ] Dark mode support
- [ ] Localization (i18n)

## Dependencies

Key packages:
- `react-native`: UI framework
- `expo`: Development platform
- `@react-navigation/*`: Navigation
- `expo-async-storage`: Local storage
- `expo-font`: Custom fonts
- `react-native-gesture-handler`: Gesture handling
- `react-native-reanimated`: Animations

## Troubleshooting

### Font Issues
If fonts don't load, comment out the `expo-font` plugin in `app.json` and use system fonts.

### Navigation Issues
Clear navigation cache: `expo start --clear`

### AsyncStorage Issues
Clear device storage: Long-press app → App Info → Storage → Clear Cache

## License

MIT License - feel free to use this project for personal and commercial purposes.

## Support

For questions or issues, create an issue in the repository or contact the development team.

---

Happy shopping with ShopHub! 🛍️
