import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "../context/AuthContext.jsx";
import Dashboard from "../pages/Dashboard/Dashboard.jsx";
import Login from "../pages/Auth/Login.jsx";
import Signup from "../pages/Auth/Signup.jsx";
import ForgotPassword from "../pages/Auth/ForgotPassword.jsx";
import VerifyOTP from "../pages/Auth/VerifyOTP.jsx";
import ResetPassword from "../pages/Auth/ResetPassword.jsx";
import ProductList from "../pages/Products/ProductList.jsx";
import AddProduct from "../pages/Products/AddProduct.jsx";
import EditProduct from "../pages/Products/EditProduct.jsx";
import WarehouseList from "../pages/Warehouses/WarehouseList.jsx";
import AddWarehouse from "../pages/Warehouses/AddWarehouse.jsx";
import Locations from "../pages/Warehouses/Locations.jsx";
import AddLocation from "../pages/Warehouses/AddLocation.jsx";
import StockList from "../pages/Stock/StockList.jsx";
import ProductStock from "../pages/Stock/ProductStock.jsx";
import ReceiptList from "../pages/Receipts/ReceiptList.jsx";
import NewReceipt from "../pages/Receipts/NewReceipt.jsx";
import ReceiptDetails from "../pages/Receipts/ReceiptDetails.jsx";
import DeliveryList from "../pages/Deliveries/DeliveryList.jsx";
import NewDelivery from "../pages/Deliveries/NewDelivery.jsx";
import DeliveryDetails from "../pages/Deliveries/DeliveryDetails.jsx";
import TransferList from "../pages/Transfers/TransferList.jsx";
import NewTransfer from "../pages/Transfers/NewTransfer.jsx";
import TransferDetails from "../pages/Transfers/TransferDetails.jsx";
import AdjustmentList from "../pages/Adjustments/AdjustmentList.jsx";
import NewAdjustment from "../pages/Adjustments/NewAdjustment.jsx";
import Activity from "../pages/Activity/Activity.jsx";

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function AppRouter() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset" element={<ResetPassword />} />

          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

          <Route path="/products" element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
          <Route path="/products/new" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
          <Route path="/products/:id/edit" element={<ProtectedRoute><EditProduct /></ProtectedRoute>} />

          <Route path="/warehouses" element={<ProtectedRoute><WarehouseList /></ProtectedRoute>} />
          <Route path="/warehouses/new" element={<ProtectedRoute><AddWarehouse /></ProtectedRoute>} />
          <Route path="/warehouses/:id/locations" element={<ProtectedRoute><Locations /></ProtectedRoute>} />
          <Route path="/warehouses/:id/locations/new" element={<ProtectedRoute><AddLocation /></ProtectedRoute>} />

          <Route path="/stock" element={<ProtectedRoute><StockList /></ProtectedRoute>} />
          <Route path="/stock/product/:id" element={<ProtectedRoute><ProductStock /></ProtectedRoute>} />

          <Route path="/receipts" element={<ProtectedRoute><ReceiptList /></ProtectedRoute>} />
          <Route path="/receipts/new" element={<ProtectedRoute><NewReceipt /></ProtectedRoute>} />
          <Route path="/receipts/:id" element={<ProtectedRoute><ReceiptDetails /></ProtectedRoute>} />

          <Route path="/deliveries" element={<ProtectedRoute><DeliveryList /></ProtectedRoute>} />
          <Route path="/deliveries/new" element={<ProtectedRoute><NewDelivery /></ProtectedRoute>} />
          <Route path="/deliveries/:id" element={<ProtectedRoute><DeliveryDetails /></ProtectedRoute>} />

          <Route path="/transfers" element={<ProtectedRoute><TransferList /></ProtectedRoute>} />
          <Route path="/transfers/new" element={<ProtectedRoute><NewTransfer /></ProtectedRoute>} />
          <Route path="/transfers/:id" element={<ProtectedRoute><TransferDetails /></ProtectedRoute>} />

          <Route path="/adjustments" element={<ProtectedRoute><AdjustmentList /></ProtectedRoute>} />
          <Route path="/adjustments/new" element={<ProtectedRoute><NewAdjustment /></ProtectedRoute>} />
          <Route path="/activity" element={<ProtectedRoute><Activity /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
