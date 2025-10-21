import { create } from 'zustand';
import { Product, CartItem, Order, SalesData, CategorySales } from '../types';

interface Store {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  salesData: SalesData[];
  categorySales: CategorySales[];
  
  // Cart actions
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Product actions
  addProduct: (product: Product) => void;
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;
  
  // Order actions
  createOrder: () => void;
  
  // Computed values
  cartTotal: () => number;
  cartItemCount: () => number;
}

// Mock data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones',
    price: 299.99,
    category: 'Electronics',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    rating: 4.5,
    sales: 234,
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Fitness tracker with heart rate monitor',
    price: 199.99,
    category: 'Electronics',
    stock: 78,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    rating: 4.3,
    sales: 456,
  },
  {
    id: '3',
    name: 'Laptop Backpack',
    description: 'Durable laptop backpack with USB charging port',
    price: 49.99,
    category: 'Accessories',
    stock: 120,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    rating: 4.7,
    sales: 789,
  },
  {
    id: '4',
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical gaming keyboard',
    price: 149.99,
    category: 'Electronics',
    stock: 33,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    rating: 4.8,
    sales: 345,
  },
  {
    id: '5',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 59.99,
    category: 'Electronics',
    stock: 95,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    rating: 4.4,
    sales: 567,
  },
  {
    id: '6',
    name: 'Phone Case',
    description: 'Shockproof protective phone case',
    price: 24.99,
    category: 'Accessories',
    stock: 200,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400',
    rating: 4.2,
    sales: 1234,
  },
];

const mockSalesData: SalesData[] = [
  { date: '2024-01-01', revenue: 12450, orders: 45 },
  { date: '2024-01-02', revenue: 15230, orders: 52 },
  { date: '2024-01-03', revenue: 18900, orders: 67 },
  { date: '2024-01-04', revenue: 14320, orders: 48 },
  { date: '2024-01-05', revenue: 21500, orders: 78 },
  { date: '2024-01-06', revenue: 19800, orders: 71 },
  { date: '2024-01-07', revenue: 23400, orders: 85 },
];

const mockCategorySales: CategorySales[] = [
  { category: 'Electronics', sales: 2435, revenue: 487000 },
  { category: 'Accessories', sales: 2023, revenue: 151725 },
  { category: 'Clothing', sales: 1567, revenue: 125360 },
  { category: 'Home & Garden', sales: 892, revenue: 89200 },
];

export const useStore = create<Store>((set, get) => ({
  products: mockProducts,
  cart: [],
  orders: [],
  salesData: mockSalesData,
  categorySales: mockCategorySales,
  
  addToCart: (product) => {
    const cart = get().cart;
    const existingItem = cart.find(item => item.product.id === product.id);
    
    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({ cart: [...cart, { product, quantity: 1 }] });
    }
  },
  
  removeFromCart: (productId) => {
    set({ cart: get().cart.filter(item => item.product.id !== productId) });
  },
  
  updateCartQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
    } else {
      set({
        cart: get().cart.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        ),
      });
    }
  },
  
  clearCart: () => {
    set({ cart: [] });
  },
  
  addProduct: (product) => {
    set({ products: [...get().products, product] });
  },
  
  updateProduct: (productId, updates) => {
    set({
      products: get().products.map(p =>
        p.id === productId ? { ...p, ...updates } : p
      ),
    });
  },
  
  deleteProduct: (productId) => {
    set({ products: get().products.filter(p => p.id !== productId) });
  },
  
  createOrder: () => {
    const cart = get().cart;
    if (cart.length === 0) return;
    
    const order: Order = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      total: get().cartTotal(),
      status: 'completed',
      items: cart,
    };
    
    set({ orders: [...get().orders, order] });
    get().clearCart();
  },
  
  cartTotal: () => {
    return get().cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  },
  
  cartItemCount: () => {
    return get().cart.reduce((count, item) => count + item.quantity, 0);
  },
}));

