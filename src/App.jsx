import React, { useState } from 'react';
import { HeaderAndMenu } from './components/HeaderAndMenu';
import { HeroSection } from './components/HeroSection';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { ProductsVault } from './components/ProductsVault';
import { CrunchLab } from './components/CrunchLab';
import { RecipesBento } from './components/RecipesBento';
import { BrandSplitAndSocial } from './components/BrandSplitAndSocial';
import { ProductModal, LocatorModal, CartDrawer } from './components/ModalsAndDrawer';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [locatorOpen, setLocatorOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added ${product.shortName} to your Snack Stash!`);
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div style={{ minHeight: '100vh', background: '#FFFDF5' }}>
      <HeaderAndMenu
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenLocator={() => setLocatorOpen(true)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onSelectRecipe={(r) => setSelectedRecipe(r)}
      />

      <main>
        <HeroSection
          onAddToCart={handleAddToCart}
          onOpenProduct={(p) => setSelectedProduct(p)}
        />
        <FeaturedCarousel
          onOpenProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
        />
        <ProductsVault
          onOpenProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
        />
        <CrunchLab />
        <RecipesBento
          selectedRecipe={selectedRecipe}
          onSelectRecipe={setSelectedRecipe}
        />
        <BrandSplitAndSocial />
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
      <LocatorModal
        open={locatorOpen}
        onClose={() => setLocatorOpen(false)}
      />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />

      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 150,
            background: '#1C1917',
            color: '#FFD100',
            padding: '12px 24px',
            borderRadius: '999px',
            fontWeight: 800,
            fontSize: '0.92rem',
            boxShadow: '0 14px 32px rgba(0,0,0,0.28)',
            border: '2px solid #FFD100',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
