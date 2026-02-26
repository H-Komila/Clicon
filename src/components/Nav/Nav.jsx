import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaTwitter, FaFacebookF, FaPinterestP, FaGithubAlt, 
  FaInstagram, FaSearch, FaCartArrowDown, FaHeart, 
  FaUser, FaBars, FaTimes, FaYoutube 
} from "react-icons/fa";
import Rasm from "./images/logo.png";

const Nav = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false); // Burger menyu uchun
  const [search, setSearch] = useState(""); // Search uchun
  const [cartCount, setCartCount] = useState(0); // Savatcha soni
  const [wishlistCount, setWishlistCount] = useState(0); // Sevimlilar soni

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <nav className='w-full font-sans'>
      {/* 1. TOP BAR (Reklama qismi) */}
      <div className='bg-black/90 text-white py-2 hidden md:block'>
        <div className='container  flex justify-between items-center'>
          <div className='flex gap-3'>
            <span className='px-3 py-1 bg-amber-300 text-black text-[12px] font-bold rounded-full animate-pulse'>
              {t('nav.title')}
            </span>
            <span className='px-3 py-1 bg-white/20 text-[12px] rounded-full'>
              {t('nav.title1')}
            </span>
          </div>
          <div className='flex items-center gap-4'>
            <p className='text-[11px] uppercase tracking-wider'>{t('nav.title2')}</p>
            <span className='text-amber-400 font-bold text-xl'>59%</span>
            <button className='bg-amber-300 text-black px-4 py-1 rounded-lg text-[12px] font-bold hover:bg-white transition-colors'>
              {t('nav.title4')}
            </button>
          </div>
        </div>
      </div>

      {/* 2. SECONDARY BAR (Ijtimoiy tarmoqlar va Til) */}
      <div className='bg-blue-600 text-white py-2 border-b border-blue-500'>
        <div className='container mx-auto px-4 flex justify-between items-center'>
          <p className='text-sm hidden sm:block'>{t('nav.text')}</p>
          <div className='flex items-center gap-4 w-full sm:w-auto justify-between'>
            <div className='flex gap-3 text-lg'>
              <FaTwitter className="hover:text-amber-300 cursor-pointer" />
              <FaFacebookF className="hover:text-amber-300 cursor-pointer" />
              <FaInstagram className="hover:text-amber-300 cursor-pointer" />
              <FaYoutube className="hover:text-amber-300 cursor-pointer" />
            </div>
            <div className='flex gap-2'>
              <select onChange={changeLanguage} className='bg-transparent border border-white/30 rounded px-1 text-sm outline-none'>
                <option className="text-black" value="en">EN</option>
                <option className="text-black" value="uz">UZ</option>
                <option className="text-black" value="ru">RU</option>
              </select>
              <select className='bg-transparent border border-white/30 rounded px-1 text-sm outline-none'>
                <option className="text-black" value="usd">USD</option>
                <option className="text-black" value="uzs">UZS</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MAIN NAV (Logo va Qidiruv) */}
      <div className='bg-blue-600 shadow-md sticky top-0 z-50'>
        <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
          {/* Logo */}
          <div className='flex-shrink-0'>
            <a href="#"><img src={Rasm} alt="Logo" className='h-10 md:h-12' /></a>
          </div>

          {/* Search (Desktop) */}
          <div className='hidden md:flex flex-grow max-w-md mx-8 relative'>
            <input 
              type="text" 
              placeholder={t("nav.text2")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className='w-full border-2 border-white rounded-full py-2 px-5 focus:outline-none focus:border-amber-400 transition-all'
            />
            <button className='absolute right-3 top-1/2 -translate-y-1/2 text-white'>
              <FaSearch size={20} />
            </button>
          </div>

          {/* Icons (Cart, Wishlist, User) */}
          <div className='flex items-center gap-5 text-gray-700'>
            <div className='relative cursor-pointer group' onClick={() => setWishlistCount(wishlistCount + 1)}>
              <FaHeart size={24} className='group-hover:text-red-500 transition-colors' />
              <span className='absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full'>
                {wishlistCount}
              </span>
            </div>
            <div className='relative cursor-pointer group' onClick={() => setCartCount(cartCount + 1)}>
              <FaCartArrowDown size={24} className='group-hover:text-yellow-500 transition-colors' />
              <span className='absolute -top-2 -right-2 bg-yellow-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full'>
                {cartCount}
              </span>
            </div>
            <FaUser size={24} className='hidden sm:block cursor-pointer hover:text-olive-300' />
            
            {/* Burger Menu Button (Mobile) */}
            <button className='md:hidden' onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU ANIMATION */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className='md:hidden bg-gray-50 border-b overflow-hidden'
          >
            <div className='p-4 space-y-4'>
              <div className='relative'>
                <input 
                  type="text" 
                  placeholder="Qidiruv..."
                  className='w-full border p-2 rounded-lg outline-none'
                />
                <FaSearch className='absolute right-3 top-3 text-gray-400' />
              </div>
              <ul className='space-y-3 font-semibold text-gray-600'>
                <li className='hover:text-blue-500 transition-colors cursor-pointer'>Bosh sahifa</li>
                <li className='hover:text-blue-500 transition-colors cursor-pointer'>Mahsulotlar</li>
                <li className='hover:text-blue-500 transition-colors cursor-pointer'>Biz haqimizda</li>
                <li className='hover:text-blue-500 transition-colors cursor-pointer'>Aloqa</li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
     
    </nav>
  );
};

export default Nav;