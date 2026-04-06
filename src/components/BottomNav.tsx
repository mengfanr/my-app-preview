import { Home, ShoppingCart, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../store';

export default function BottomNav() {
  const { cart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex justify-around items-center z-50">
      <NavLink to="/" className={({ isActive }) => `flex flex-col items-center text-xs ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
        <Home size={24} className="mb-1" />
        首页
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => `flex flex-col items-center text-xs relative ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
        <div className="relative">
          <ShoppingCart size={24} className="mb-1" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        购物车
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => `flex flex-col items-center text-xs ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
        <User size={24} className="mb-1" />
        我的
      </NavLink>
    </div>
  );
}
