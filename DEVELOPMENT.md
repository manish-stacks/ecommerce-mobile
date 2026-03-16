# Development Guide

## Getting Started with Development

### Environment Setup

1. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

3. **Run on simulator/device**
   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## Project Architecture

### Folder Structure

```
src/
├── screens/           # Application screens
│   ├── auth/         # Authentication screens
│   ├── home/         # Home/main screen
│   ├── products/     # Product details
│   ├── categories/   # Category browsing
│   ├── cart/         # Shopping cart
│   ├── checkout/     # Checkout flow
│   └── profile/      # User profile
├── components/        # Reusable UI components
├── context/          # Context API providers
├── navigation/       # Navigation configuration
├── data/            # Static data and utilities
├── types/           # TypeScript definitions
└── App.tsx          # Root app component
```

### Component Patterns

All components follow consistent patterns:

1. **Functional Components with Hooks**
   ```typescript
   const MyComponent = ({ prop1, prop2 }: Props) => {
     return (
       <View>
         <Text>{prop1}</Text>
       </View>
     );
   };
   ```

2. **State Management**
   - Use Context API for global state (Cart, Auth)
   - Use useState for local component state
   - Use custom hooks (useCart, useAuth) for easy access

3. **Navigation**
   - Stack navigators for logical flows
   - Bottom tab navigator for main navigation
   - Pass route params for data between screens

## Working with Context

### Using Cart Context

```typescript
import { useCart } from '../context/CartContext';

const MyComponent = () => {
  const { cart, addToCart, removeFromCart } = useCart();
  
  // Use cart functionality
};
```

### Using Auth Context

```typescript
import { useAuth } from '../context/AuthContext';

const MyComponent = () => {
  const { user, isSignedIn, login, logout } = useAuth();
  
  // Use auth functionality
};
```

## Styling Guide

### Color Palette

- **Primary**: `#2563EB` (Blue)
- **Neutral**: `#1F2937` (Gray-900), `#6B7280` (Gray-500), `#F3F4F6` (Gray-100)
- **Success**: `#059669` (Green)
- **Error**: `#DC2626` (Red)

### Typography

- **Bold**: `fontFamily: 'Inter-Bold'`, `fontSize: 18-28`
- **SemiBold**: `fontFamily: 'Inter-SemiBold'`, `fontSize: 14-18`
- **Regular**: `fontFamily: 'Inter-Regular'`, `fontSize: 13-16`

### Spacing

Use standard spacing scale:
- `8px` → `padding: 8`
- `12px` → `padding: 12`
- `16px` → `padding: 16`
- `24px` → `padding: 24`

## Adding New Features

### Adding a New Screen

1. Create screen file in appropriate folder:
   ```typescript
   // src/screens/features/NewScreen.tsx
   import React from 'react';
   import { View, Text, SafeAreaView } from 'react-native';

   const NewScreen = ({ navigation }: any) => {
     return (
       <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
         <View>
           <Text>New Screen</Text>
         </View>
       </SafeAreaView>
     );
   };

   export default NewScreen;
   ```

2. Add navigation route in appropriate navigator file

3. Update navigation type definitions in `src/types/index.ts`

### Adding a New Product

Edit `src/data/products.ts`:

```typescript
const NEW_PRODUCT: Product = {
  id: 'new-id',
  name: 'Product Name',
  price: 99.99,
  image: 'product.png',
  category: 'Category',
  rating: 4.5,
  reviews: 100,
  description: 'Description',
  inStock: true,
};
```

### Adding New Context

1. Create context file:
   ```typescript
   // src/context/NewContext.tsx
   import React, { createContext, useContext, ReactNode } from 'react';

   interface NewContextType {
     // define interface
   }

   const NewContext = createContext<NewContextType | undefined>(undefined);

   export const NewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
     // implement provider
     return (
       <NewContext.Provider value={{}}>
         {children}
       </NewContext.Provider>
     );
   };

   export const useNew = () => {
     const context = useContext(NewContext);
     if (!context) {
       throw new Error('useNew must be used within NewProvider');
     }
     return context;
   };
   ```

2. Add provider to `App.tsx`

## Testing

### Manual Testing Checklist

- [ ] Auth flow (signup, login, logout)
- [ ] Product browsing and search
- [ ] Category filtering
- [ ] Add to cart functionality
- [ ] Cart persistence (reload app)
- [ ] Checkout flow
- [ ] Order confirmation
- [ ] Profile screen
- [ ] Navigation between tabs
- [ ] Back navigation

### Debug Tips

1. **Enable red box errors**
   - Shows detailed error messages

2. **Use console.log for debugging**
   ```typescript
   console.log('Debug:', data);
   ```

3. **React Native Debugger**
   - Install: https://github.com/jhen0409/react-native-debugger
   - Enable via Expo menu

4. **Check AsyncStorage**
   ```typescript
   import AsyncStorage from '@react-native-async-storage/async-storage';
   
   AsyncStorage.getAllKeys().then(keys => {
     console.log(keys);
   });
   ```

## Performance Optimization

### Best Practices

1. **FlatList Optimization**
   - Use `numColumns` for grid layout
   - Set `keyExtractor` for proper rendering
   - Use `scrollEnabled={false}` for nested lists

2. **Context Optimization**
   - Split contexts by concern (Cart, Auth)
   - Use custom hooks to avoid prop drilling

3. **Navigation**
   - Lazy load screens when possible
   - Use `animationEnabled: false` for faster navigation

4. **Image Optimization**
   - Use appropriate image sizes
   - Cache images when fetching from API

## Deployment

### Build for Production

```bash
# iOS
expo build:ios

# Android
expo build:android

# Web
npm run build
```

### Configuration

Update `app.json` with your app details:
- `name`: App name
- `version`: Version number
- `slug`: URL slug
- `description`: App description

## Common Issues & Solutions

### Issue: Fonts not loading
**Solution**: Check `assets/fonts/` directory and ensure font files exist

### Issue: AsyncStorage not persisting
**Solution**: Check device storage permissions and ensure app isn't cleared

### Issue: Navigation not working
**Solution**: Verify route names match in navigator and navigation calls

### Issue: Context value undefined
**Solution**: Ensure component is wrapped with provider and using correct hook

## Resources

- [React Native Docs](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)
- [Expo Documentation](https://docs.expo.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## Contributing

When adding new features:
1. Follow existing code style and patterns
2. Update type definitions
3. Add comments for complex logic
4. Test thoroughly on device
5. Update README if needed

## License

MIT License - See LICENSE file for details
