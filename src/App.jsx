import React, { useState } from 'react';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav/Nav';
import Article from './components/Article/Article';
import ShoppingCart from './components/ShoppingCart/ShoppingCart';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Wishlist from './components/Wishlist/Wishlist';
import Footer from './components/Footear/Footear';

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  // 1. Qidiruv so'zi uchun state qo'shdik
  const [searchTerm, setSearchTerm] = useState("");

  // Savatga qo'shish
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

  // Savatdan o'chirish
  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  // Tanlanganlarga qo'shish yoki o'chirish
  const handleToggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const isExist = prev.find(item => item.id === product.id);
      if (isExist) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // 2. Navdan keladigan qidiruv so'zini qabul qiluvchi funksiya
  const handleSearch = (value) => {
    setSearchTerm(value.toLowerCase());
  };

  const totalCartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <Router>
      {/* 3. Navga onSearch funksiyasini yuboramiz */}
      <Nav 
        cartCount={totalCartCount} 
        wishlistCount={wishlistItems.length} 
        onSearch={handleSearch} 
      />
      
      <Routes>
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

        <Route path="/cart" element={
          <ShoppingCart 
            cartItems={cartItems} 
            onRemove={handleRemoveFromCart} 
          />
        } />

        <Route path="/wishlist" element={
          <Wishlist 
            wishlistItems={wishlistItems} 
            onRemove={handleToggleWishlist} 
            onAddToCart={handleAddToCart}
          />
        } />
      </Routes>
      <Footer/>
    </Router>
  );
};

export default App;