import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    originalPrice: 299.99,
    image: 'headphones.png',
    category: 'Electronics',
    rating: 4.8,
    reviews: 1250,
    description: 'High-quality wireless headphones with active noise cancellation and 30-hour battery life.',
    inStock: true,
    specs: {
      color: 'Black',
      material: 'Aluminum',
    },
  },
  {
    id: '2',
    name: 'Ultra 4K Smart Watch',
    price: 399.99,
    image: 'smartwatch.png',
    category: 'Electronics',
    rating: 4.6,
    reviews: 856,
    description: 'Advanced smartwatch with heart rate monitoring, GPS, and 7-day battery.',
    inStock: true,
    specs: {
      color: 'Silver',
      material: 'Stainless Steel',
    },
  },
  {
    id: '3',
    name: 'Leather Crossbody Bag',
    price: 129.99,
    originalPrice: 189.99,
    image: 'bag.png',
    category: 'Fashion',
    rating: 4.7,
    reviews: 432,
    description: 'Stylish genuine leather crossbody bag with adjustable strap.',
    inStock: true,
    specs: {
      color: 'Cognac',
      material: 'Genuine Leather',
    },
  },
  {
    id: '4',
    name: 'Classic Running Shoes',
    price: 119.99,
    image: 'shoes.png',
    category: 'Fashion',
    rating: 4.5,
    reviews: 678,
    description: 'Comfortable and durable running shoes with advanced cushioning technology.',
    inStock: true,
    specs: {
      color: 'White',
      size: '10',
      material: 'Mesh/Rubber',
    },
  },
  {
    id: '5',
    name: 'Portable USB-C Hub',
    price: 79.99,
    image: 'hub.png',
    category: 'Electronics',
    rating: 4.4,
    reviews: 523,
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.',
    inStock: true,
  },
  {
    id: '6',
    name: 'Organic Cotton T-Shirt',
    price: 39.99,
    originalPrice: 59.99,
    image: 'tshirt.png',
    category: 'Fashion',
    rating: 4.6,
    reviews: 234,
    description: '100% organic cotton T-shirt available in multiple colors.',
    inStock: true,
    specs: {
      color: 'Charcoal',
      size: 'M',
      material: 'Organic Cotton',
    },
  },
  {
    id: '7',
    name: 'Stainless Steel Water Bottle',
    price: 34.99,
    image: 'bottle.png',
    category: 'Home',
    rating: 4.7,
    reviews: 892,
    description: 'Insulated water bottle keeps drinks hot or cold for 24 hours.',
    inStock: true,
    specs: {
      color: 'Silver',
      material: 'Stainless Steel',
    },
  },
  {
    id: '8',
    name: 'Wireless Charging Pad',
    price: 49.99,
    image: 'charger.png',
    category: 'Electronics',
    rating: 4.3,
    reviews: 445,
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    inStock: false,
  },
  {
    id: '9',
    name: 'Premium Coffee Maker',
    price: 189.99,
    image: 'coffee.png',
    category: 'Home',
    rating: 4.8,
    reviews: 321,
    description: 'Programmable coffee maker with thermal carafe and brew strength control.',
    inStock: true,
  },
  {
    id: '10',
    name: 'Minimalist Desk Lamp',
    price: 69.99,
    originalPrice: 99.99,
    image: 'lamp.png',
    category: 'Home',
    rating: 4.5,
    reviews: 198,
    description: 'LED desk lamp with adjustable brightness and color temperature.',
    inStock: true,
  },
];

export const CATEGORIES = [
  { id: 'all', name: 'All Products', icon: '🏪' },
  { id: 'Electronics', name: 'Electronics', icon: '📱' },
  { id: 'Fashion', name: 'Fashion', icon: '👕' },
  { id: 'Home', name: 'Home', icon: '🏠' },
];

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return PRODUCTS;
  return PRODUCTS.filter((product) => product.category === category);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return PRODUCTS.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery)
  );
};
