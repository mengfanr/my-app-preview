/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './store';
import Layout from './components/Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import AfterSales from './pages/AfterSales';
import OrderDetail from './pages/OrderDetail';
import ApplyAfterSales from './pages/ApplyAfterSales';

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="orders" element={<Orders />} />
            <Route path="order/:id" element={<OrderDetail />} />
            <Route path="profile" element={<Profile />} />
            <Route path="after-sales" element={<AfterSales />} />
            <Route path="after-sales/apply/:id" element={<ApplyAfterSales />} />
          </Route>
        </Routes>
      </HashRouter>
    </StoreProvider>
  );
}
