import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "./api/client.js";
import { checkSession } from "./api/checkSession.js";
import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";
import Products from "./pages/Products.jsx";
import Product from "./pages/Product.jsx";
import Checkout from "./pages/Checkout.jsx";
import Category from "./pages/Category.jsx";
import NotFound from "./pages/NotFound.jsx";
import OrderStatus from "./pages/OrderStatus.jsx";
import ShopInfo from "./pages/ShopInfo.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import MyOrders from "./pages/MyOrders.jsx";
import AdminProducts from "./pages/AdminProducts.jsx";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState("");

  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("eshop.cart.v1");
      if (!savedCart) return [];

      const items = JSON.parse(savedCart);
      if (!Array.isArray(items)) return [];

      for (const item of items) {
        if (!item || item.id == null) return [];
        if (typeof item.title !== "string") return [];
        if (typeof item.price !== "number" || item.price < 0) return [];
        if (!Number.isInteger(item.quantity) || item.quantity < 1) return [];
      }

      return items;
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    if (!token) return;

    async function checkUser() {
      try {

        const response = await fetch(`${API_BASE_URL}/auth/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        checkSession(response, token);
        if (!response.ok) {
          throw new Error("Could not check your login. Please try refreshing the page.");
        }

        const data = await response.json();
        if (sessionStorage.getItem("accessToken") === token) {
          setUser({ email: data.email, isAdmin: data.isAdmin });
        }
      } catch (error) {
        if (sessionStorage.getItem("accessToken") === token) {
          setAuthError(error.message);
        }
      }
    }

    checkUser();

  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("eshop.cart.v1", JSON.stringify(cartItems));
    } catch {
      return;
    }
  }, [cartItems]);

  function handleLogin(userData) {
    setUser(userData);
    setAuthError("");
  }

  function addToCart(product) {
    setCartItems((previousItems) => {
      const alreadyInCart = previousItems.some(
        (item) => item.id === product.id,
      );

      if (alreadyInCart) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  }

  return (
    <BrowserRouter>
      <div className="app">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header cartItems={cartItems} user={user} setUser={setUser} />
        {authError && <p className="container" role="alert">{authError}</p>}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/login"
            element={<Login setUser={handleLogin} />}
          />
          <Route path="/order-complete" element={<OrderStatus />} />
          <Route path="/info/:page" element={<ShopInfo />} />
          <Route
            path="/checkout"
            element={
              <Checkout cartItems={cartItems} setCartItems={setCartItems} />
            }
          />
          <Route
            path="/cart"
            element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}
          />
          <Route path="/orders" element={<MyOrders key={user ? user.email + user.isAdmin : "guest"} user={user} />} />
          <Route path="/admin/products" element={<AdminProducts key={user ? user.email : "guest"} user={user} />} />
          <Route path="/products" element={<Products />} />
          <Route
            path="/products/:id"
            element={<Product addToCart={addToCart} />}
          />
          <Route path="/category/:category" element={<Category />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
