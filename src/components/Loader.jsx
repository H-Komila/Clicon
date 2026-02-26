import React, { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Komponentlarni import qilish
import Nav from './components/Nav/Nav';
import Article from './components/Article/Article';
import ShoppingCart from './components/ShoppingCart/ShoppingCart';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Wishlist from './components/Wishlist/Wishlist';
import Footer from './components/Footear/Footear';
import Loader from './components/Loader/Loader'; // Loader komponentingiz

const App = () => {
  // --- STATE-LAR ---
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // --- LOADER EFFEKTI ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 soniyadan keyin sayt ochiladi
    return () => clearTimeout(timer);
  }, []);

  // --- SAVAT FUNKSIYALARI ---
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const isExist = prevItems.find((item) => item.id === product.id);
      if (isExist) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  // --- WISHLIST (TANLANGANLAR) FUNKSIYASI ---
  const handleToggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const isExist = prev.find(item => item.id === product.id);
      if (isExist) {
        return prev.filter(item => item.id !== product.id); // Bor bo'lsa o'chiradi
      }
      return [...prev, product]; // Yo'q bo'lsa qo'shadi
    });
  };

  // --- QIDIRUV FUNKSIYASI ---
  const handleSearch = (value) => {
    setSearchTerm(value.toLowerCase());
  };

  // Savatdagi umumiy mahsulotlar soni
  const totalCartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Agar yuklanish holatida bo'lsa, faqat Loader chiqadi
  if (loading) {
    return <Loader />;
  }

  return (
    <Router>
      {/* Navigatsiya qismi */}
      <Nav 
        cartCount={totalCartCount} 
        wishlistCount={wishlistItems.length} 
        onSearch={handleSearch} 
      />
      
      <main className="min-h-[80vh]">
        <Routes>
          {/* Asosiy sahifa */}
          <Route path="/" element={
            <> 
              <Header />
              <Hero />
              <Article 
                searchTerm={searchTerm}
                onAddToCart={handleAddToCart} 
                onAddToWishlist={handleToggleWishlist} 
                wishlistItems={wishlistItems}
              />
            </>
          } />

          {/* Savatcha sahifasi */}
          <Route path="/cart" element={
            <ShoppingCart 
              cartItems={cartItems} 
              onRemove={handleRemoveFromCart} 
            />
          } />

          {/* Sevimlilar sahifasi */}
          <Route path="/wishlist" element={
            <Wishlist 
              wishlistItems={wishlistItems} 
              onRemove={handleToggleWishlist} 
              onAddToCart={handleAddToCart}
            />
          } />
        </Routes>
      </main>

      {/* Footer qismi */}
      <Footer />
    </Router>
  );
};

export default App;