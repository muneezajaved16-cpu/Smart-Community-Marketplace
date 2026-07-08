import { Routes, Route } from "react-router-dom";

// Home
import Home from "../pages/Home/Home";

// Authentication
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";

// Dashboard
import Dashboard from "../pages/Dashboard/Dashboard";

// Profile
import Profile from "../pages/Profile/Profile";
import EditProfile from "../pages/Profile/EditProfile";

// Products
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/Products/ProductDetails";
import AddProduct from "../pages/Products/AddProduct";
import EditProduct from "../pages/Products/EditProduct";

// Services
import Services from "../pages/Services/Services";
import ServiceDetails from "../pages/Services/ServiceDetails";
import AddService from "../pages/Services/AddService";
import EditService from "../pages/Services/EditService";

// Booking
import Booking from "../pages/Booking/Booking";
import BookingHistory from "../pages/Booking/BookingHistory";

// Chat (Messages)
import Chat from "../pages/Chat/Chat";

// Favorites
import Favorites from "../pages/Favorites/Favorites";

// Notifications
import Notifications from "../pages/Notifications/Notifications";

// 404
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Profile */}
      <Route path="/profile" element={<Profile />} />
      <Route path="/edit-profile" element={<EditProfile />} />

      {/* Products */}
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/add-product" element={<AddProduct />} />
      <Route path="/edit-product/:id" element={<EditProduct />} />

      {/* Services */}
      <Route path="/services" element={<Services />} />
      <Route path="/services/:id" element={<ServiceDetails />} />
      <Route path="/add-service" element={<AddService />} />
      <Route path="/edit-service/:id" element={<EditService />} />

      {/* Bookings */}
      <Route path="/bookings" element={<Booking />} />
      <Route path="/booking-history" element={<BookingHistory />} />

      {/* Messages */}
      <Route path="/chat" element={<Chat />} />
      <Route path="/messages" element={<Chat />} />

      {/* Favorites */}
      <Route path="/favorites" element={<Favorites />} />

      {/* Notifications */}
      <Route path="/notifications" element={<Notifications />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default AppRoutes;