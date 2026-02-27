import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import theme from './theme';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';
import PartnerList from './pages/PartnerList';
import PartnerForm from './pages/PartnerForm';
import OrderList from './pages/OrderList';
import OrderForm from './pages/OrderForm';
import OrderDetails from './pages/OrderDetails';
import GRNList from './pages/GRNList';
import InvoiceList from './pages/InvoiceList';
import Profile from './pages/Profile';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';



function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/products/add" element={<ProductForm />} />
              <Route path="/products/edit/:id" element={<ProductForm />} />
              <Route path="/customers" element={<PartnerList />} />
              <Route path="/partners" element={<PartnerList />} />
              <Route path="/partners/add" element={<PartnerForm />} />
              <Route path="/partners/edit/:id" element={<PartnerForm />} />
              <Route path="/orders" element={<OrderList />} />
              <Route path="/orders/:id" element={<OrderDetails />} />
              <Route path="/orders/add/:type" element={<OrderForm />} />
              <Route path="/sales" element={<OrderList />} />
              <Route path="/purchase" element={<OrderList />} />
              <Route path="/grn" element={<GRNList />} />
              <Route path="/invoices" element={<InvoiceList />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Route>
        </Routes>
      </Router>
      <ToastContainer position="top-right" autoClose={3000} />
    </ThemeProvider>
  );
}

export default App;
