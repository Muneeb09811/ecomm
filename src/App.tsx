import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';
import Profile from './pages/Profile';
import SellerDashboard from './pages/seller/SellerDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import CareerLayout from './career/CareerLayout';
import CareerHome from './career/CareerHome';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      
      <Route path="/seller/*" element={<SellerDashboard />} />
      <Route path="/admin/*" element={<AdminDashboard />} />
      
      <Route path="/careers" element={<CareerLayout />}>
        <Route index element={<CareerHome />} />
      </Route>
    </Routes>
  );
}
