import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Banner from "./components/Banner";
import OrderBanner from "./components/OrderBanner";
import CategoryGrid from "./components/CategoryGrid";
import ProductSection from "./components/ProductSection";
import CategoryPage from "./components/CategoryPage";
import ProductDetailPage from "./components/ProductDetailPage";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import { productSections } from "./data/products";

function HomePage({ cart, onAdd, onRemove }) {
  return (
    <>
      <Banner />
      <OrderBanner />
      <CategoryGrid />

      {productSections.map((section) => (
        <ProductSection
          key={section.id}
          section={section}
          cart={cart}
          onAdd={onAdd}
          onRemove={onRemove}
        />
      ))}
    </>
  );
}

function App() {
  const [cart, setCart] = useState({}); // { [productId]: { product, quantity } }
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAdd = (product) => {
    setCart((prev) => {
      const existing = prev[product.id];
      const quantity = existing ? existing.quantity + 1 : 1;
      return { ...prev, [product.id]: { product, quantity } };
    });
  };

  const handleRemove = (product) => {
    setCart((prev) => {
      const existing = prev[product.id];
      if (!existing) return prev;

      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[product.id];
        return next;
      }

      return {
        ...prev,
        [product.id]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  };

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <div className="app">
        <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

        <Routes>
          <Route
            path="/"
            element={<HomePage cart={cart} onAdd={handleAdd} onRemove={handleRemove} />}
          />
          <Route
            path="/category/:categoryId"
            element={<CategoryPage cart={cart} onAdd={handleAdd} onRemove={handleRemove} />}
          />
          <Route
            path="/product/:productId"
            element={<ProductDetailPage cart={cart} onAdd={handleAdd} onRemove={handleRemove} />}
          />
        </Routes>

        <Footer />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onAdd={handleAdd}
          onRemove={handleRemove}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
