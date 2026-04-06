import React, { createContext, useContext, useState, ReactNode } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  factory: string;
  region: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string;
  category: string;
  sales: number;
  isNew: boolean;
  description: string;
  specs: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type OrderStatus = 'pending_payment' | 'pending_delivery' | 'completed' | 'refunded';

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  isMerged: boolean;
};

type StoreContextType = {
  user: User | null;
  login: (phone: string) => void;
  logout: () => void;
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  orders: Order[];
  createOrder: (items: CartItem[], total: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
};

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: '新鲜苹果 1kg', price: 12.9, stock: 50, image: 'https://picsum.photos/seed/apple/200/200', category: '生鲜', sales: 120, isNew: true, description: '产地直发，脆甜多汁', specs: '1kg/份' },
  { id: '2', name: '原味薯片 104g', price: 6.5, stock: 100, image: 'https://picsum.photos/seed/chips/200/200', category: '零食', sales: 300, isNew: false, description: '经典原味，酥脆可口', specs: '104g/包' },
  { id: '3', name: '纯净水 500ml*12', price: 15.0, stock: 20, image: 'https://picsum.photos/seed/water/200/200', category: '饮料', sales: 50, isNew: false, description: '天然纯净，解渴佳品', specs: '500ml*12瓶/箱' },
  { id: '4', name: '进口啤酒 330ml*6', price: 45.0, stock: 10, image: 'https://picsum.photos/seed/beer/200/200', category: '酒水', sales: 20, isNew: true, description: '麦香浓郁，口感醇厚', specs: '330ml*6听/排' },
  { id: '5', name: '香蕉 1把', price: 8.9, stock: 30, image: 'https://picsum.photos/seed/banana/200/200', category: '生鲜', sales: 150, isNew: false, description: '香甜软糯，补充能量', specs: '约800g/把' },
  { id: '6', name: '巧克力饼干 200g', price: 18.5, stock: 60, image: 'https://picsum.photos/seed/cookie/200/200', category: '零食', sales: 210, isNew: true, description: '浓郁巧克力，下午茶首选', specs: '200g/盒' },
];

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const login = (phone: string) => {
    if (phone === '13800138000') {
      setUser({
        id: 'u1',
        name: '张三',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
        phone: '13800138000',
        factory: '东北区 - 分公司A - 厂区1',
        region: '东北区'
      });
    } else {
      alert('手机号未在系统中录入，无权限，请联系管理员');
    }
  };

  const logout = () => setUser(null);

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const createOrder = (items: CartItem[], total: number) => {
    const newOrder: Order = {
      id: `ORD${Date.now()}`,
      items,
      total,
      status: 'pending_payment',
      createdAt: new Date().toISOString(),
      isMerged: false,
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <StoreContext.Provider value={{
      user, login, logout,
      products: MOCK_PRODUCTS,
      cart, addToCart, updateCartQuantity, removeFromCart, clearCart,
      orders, createOrder, updateOrderStatus
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
