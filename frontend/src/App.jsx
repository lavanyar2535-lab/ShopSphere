import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

import Loader from "./components/common/Loader";
import ProtectedRoute from "./components/protected/ProtectedRoute";
import AdminRoute from "./components/protected/AdminRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ===============================
// Lazy Loaded User Pages
// ===============================

const Home = lazy(() => import("./pages/Home/Home"));

const ProductDetails = lazy(() =>
  import("./pages/ProductDetails/ProductDetails")
);

const Cart = lazy(() =>
  import("./pages/Cart/Cart")
);

const Login = lazy(() =>
  import("./pages/Login/Login")
);

const Register = lazy(() =>
  import("./pages/Register/Register")
);

const Checkout = lazy(() =>
  import("./pages/Checkout/Checkout")
);

const Orders = lazy(() =>
  import("./pages/Orders/Orders")
);

// ===============================
// Lazy Loaded Admin Pages
// ===============================

const AdminDashboard = lazy(() =>
  import("./pages/Admin/AdminDashboard")
);

const AdminProducts = lazy(() =>
  import("./pages/Admin/AdminProducts")
);

const AddProduct = lazy(() =>
  import("./pages/Admin/AddProduct")
);

const EditProduct = lazy(() =>
  import("./pages/Admin/EditProduct")
);

const AdminOrders = lazy(() =>
  import("./pages/Admin/AdminOrders")
);

const AdminUsers = lazy(() =>
  import("./pages/Admin/AdminUsers")
);

// ===============================
// 404 Page
// ===============================

const NotFound = lazy(() =>
  import("./pages/NotFound")
);

// ===============================
// App Component
// ===============================

function App() {
  return (
    <>
      <Suspense fallback={<Loader />}>

        <Routes>

          {/* =============================== */}
          {/* USER ROUTES */}
          {/* =============================== */}

          <Route
            path="/"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />

          <Route
            path="/product/:id"
            element={
              <MainLayout>
                <ProductDetails />
              </MainLayout>
            }
          />

          {/* Cart */}

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Cart />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* Login */}

          <Route
            path="/login"
            element={
              <MainLayout>
                <Login />
              </MainLayout>
            }
          />

          {/* Register */}

          <Route
            path="/register"
            element={
              <MainLayout>
                <Register />
              </MainLayout>
            }
          />

          {/* Checkout */}

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Checkout />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* My Orders */}

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <Orders />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* =============================== */}
          {/* ADMIN ROUTES */}
          {/* =============================== */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              </ProtectedRoute>
            }
          >

            <Route
              index
              element={<AdminDashboard />}
            />

            <Route
              path="products"
              element={<AdminProducts />}
            />

            <Route
              path="add-product"
              element={<AddProduct />}
            />

            <Route
              path="edit-product/:id"
              element={<EditProduct />}
            />

            <Route
              path="orders"
              element={<AdminOrders />}
            />

            <Route
              path="users"
              element={<AdminUsers />}
            />

          </Route>

          {/* =============================== */}
          {/* 404 PAGE */}
          {/* =============================== */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </Suspense>

      {/* Toast Notifications */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />

    </>
  );
}

export default App;