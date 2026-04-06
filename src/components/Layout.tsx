import { Outlet, useLocation, Navigate } from 'react-router-dom';
import BottomNav from './BottomNav';
import { useStore } from '../store';

export default function Layout() {
  const location = useLocation();
  const { user } = useStore();
  const hideNavPaths = ['/login', '/checkout', '/product/'];
  const shouldHideNav = hideNavPaths.some(path => location.pathname.startsWith(path));

  if (!user && location.pathname !== '/login') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex justify-center bg-gray-100 min-h-screen">
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative pb-16 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
        {!shouldHideNav && <BottomNav />}
      </div>
    </div>
  );
}
