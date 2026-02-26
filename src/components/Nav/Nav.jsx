import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaTwitter, FaFacebookF, FaInstagram, FaSearch, 
  FaCartArrowDown, FaRegHeart, FaUser, FaBars, FaTimes, FaYoutube 
} from "react-icons/fa";
import { Link } from 'react-router-dom';
import Rasm from "./images/logo.png"; // Logo yo'lini tekshiring

const Nav = ({ cartCount, wishlistCount, onSearch }) => {
   
  
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false); // Mobil menyu uchun
  const [search, setSearch] = useState("");
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value); // Har bir harf yozilganda filtrlash uchun
  };

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };
  

  return (
    <nav className='w-full font-sans shadow-sm'>
      {/* 1. TOP BAR (Qora reklama qismi) */}
      <div className='bg-[#1B6392] text-white py-2 hidden md:block border-b border-white/10'>
        <div className='container mx-auto px-4 flex justify-between items-center'>
          <p className='text-sm font-light'>Welcome to Clicon online eCommerce store.</p>
          <div className='flex items-center gap-6'>
            <div className='flex items-center gap-3'>
              <span className='text-sm'>Follow us:</span>
              <div className='flex gap-3'>
                <FaTwitter className="hover:text-amber-400 cursor-pointer transition-colors" />
                <FaFacebookF className="hover:text-amber-400 cursor-pointer transition-colors" />
                <FaInstagram className="hover:text-amber-400 cursor-pointer transition-colors" />
                <FaYoutube className="hover:text-amber-400 cursor-pointer transition-colors" />
              </div>
            </div>
            <div className='h-4 w-[1px] bg-white/30'></div>
            <div className='flex gap-4 items-center'>
              <select onChange={changeLanguage} className='bg-transparent text-sm outline-none cursor-pointer'>
                <option className="text-black" value="en">Eng</option>
                <option className="text-black" value="uz">Uzb</option>
                <option className="text-black" value="ru">Rus</option>
              </select>
              <select className='bg-transparent text-sm outline-none cursor-pointer'>
                <option className="text-black" value="usd">USD</option>
                <option className="text-black" value="uzs">UZS</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAV (Ko'k qism - Logo, Search, Icons) */}
      <div className='bg-[#1B6392] py-5 sticky top-0 z-50 shadow-lg'>
        <div className='container mx-auto px-4 flex justify-between items-center gap-4 text-white'>
          {/* Logo */}
          <div className='flex-shrink-0'>
            <Link to="/">
              <img src={Rasm} alt="Clicon Logo" className='h-10 md:h-11' />
            </Link>
          </div>

        {/* Search Bar (Desktop) */}
<div className='hidden md:flex flex-grow max-w-2xl relative items-center'>
  <div className="relative w-full group">
    <input 
      type="text" 
      placeholder="Search for anything..."
      value={search}
      onChange={handleSearchChange}
      className='w-full py-3 pl-5 pr-14 rounded-md focus:outline-none text-gray-800 placeholder:text-gray-200 border-2 border-transparent focus:border-amber-400 transition-all shadow-inner'
    />
    
    {/* Qidiruv tugmasi (O'ng tarafdagi icon qismi) */}
    <div className='absolute right-0 top-0 bottom-0 flex items-center pr-4'>
      <div className="h-6 w-[1px] bg-gray-200 mr-3"></div> {/* Ajratuvchi chiziq */}
      <button className='text-gray-300 hover:text-[#1B6392] transform hover:scale-110 transition-all duration-200'>
        <FaSearch size={20} />
      </button>
    </div>
  </div>

  {/* Agar qidiruv natijasi bo'lsa, "X" tugmasini chiqarish (ixtiyoriy) */}
  {search && (
    <button 
      onClick={() => {setSearch(""); onSearch("");}}
      className="absolute right-16 text-gray-400 hover:text-red-500 transition-colors"
    >
      <FaTimes size={14} />
    </button>
  )}
</div>

          {/* Icons Group */}
          <div className='flex items-center gap-5'> {/* <-- BU DIV QALIB KETGAN EDI */}
            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 group">
              <FaRegHeart size={26} className="group-hover:text-red-600 transition-all" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#FA8232] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart */}
            <Link to="/cart" className='relative p-2 group'>
              <FaCartArrowDown size={26} className='group-hover:text-amber-400 transition-all' />
              {cartCount > 0 && (
                <span className='absolute top-0 right-0 bg-white text-[#1B6392] text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-[#1B6392]'>
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Account */}
            <div className='hidden sm:block cursor-pointer group p-2'>
              <FaUser size={26} className='group-hover:text-blue-200 transition-all' />
            </div>

            {/* Mobile Burger Button */}
            <button className='md:hidden p-2' onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. CATEGORY BAR (Pastki oq qism) */}
      <div className='bg-white border-b hidden md:block'>
        <div className='container mx-auto px-4 py-3'>
          <ul className='flex items-center gap-8 text-sm font-medium text-gray-600'>
            <li className='text-[#1B6392] font-bold cursor-pointer hover:text-orange-500 transition-colors'>All Categories</li>
            <li className='hover:text-[#1B6392] cursor-pointer transition-colors'>Track Order</li>
            <li className='hover:text-[#1B6392] cursor-pointer transition-colors'>Customer Support</li>
            <li className='hover:text-[#1B6392] cursor-pointer transition-colors'>Need Help?</li>
          </ul>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-[55] md:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className='fixed top-0 left-0 bottom-0 w-[80%] max-w-[300px] z-[60] bg-white md:hidden p-6 shadow-2xl text-black'
            >
              <div className='flex justify-between items-center mb-8 border-b pb-4'>
                <img src={Rasm} alt="Logo" className='h-8 brightness-0' />
                <button onClick={() => setIsOpen(false)} className='text-gray-500 hover:text-black'>
                  <FaTimes size={24} />
                </button>
              </div>
              <ul className='space-y-6 text-lg font-semibold text-gray-800'>
                <li onClick={() => setIsOpen(false)}><Link to="/" className="hover:text-[#1B6392]">Home</Link></li>
                <li onClick={() => setIsOpen(false)}><Link to="/wishlist" className="hover:text-[#1B6392]">Wishlist ({wishlistCount})</Link></li>
                <li onClick={() => setIsOpen(false)}><Link to="/cart" className="hover:text-[#1B6392]">Shopping Cart ({cartCount})</Link></li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;