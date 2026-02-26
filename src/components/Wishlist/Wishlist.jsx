import React from 'react';
import { Link } from 'react-router-dom';
import { FaTimes, FaCartPlus, FaHeart } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Wishlist = ({ wishlistItems, onRemove, onAddToCart }) => {
  return (
    <div className="bg-gray-50 min-h-screen py-6 md:py-10">
      <div className="container mx-auto px-4">
        
        {/* Sarlavha qismi */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6 md:mb-8"
        >
          <div className="p-2.5 md:p-3 bg-red-100 rounded-lg text-red-500">
            <FaHeart size={20} className="md:w-6 md:h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">Saralanganlar</h2>
            <p className="text-xs md:text-sm text-gray-500">Siz yoqtirgan {wishlistItems.length} ta mahsulot</p>
          </div>
        </motion.div>
        
        {wishlistItems.length === 0 ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-16 md:py-24 bg-white rounded-2xl shadow-sm border border-gray-100 px-4"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-block mb-6 text-gray-200"
            >
              <FaHeart size={60} className="md:w-20 md:h-20" />
            </motion.div>
            <h2 className="text-xl md:text-2xl font-semibold mb-2 text-gray-700">Sevimlilar ro'yxati bo'sh</h2>
            <p className="text-sm text-gray-400 mb-8 max-w-xs mx-auto">
              Sizga yoqqan mahsulotlarni keyinchalik ko'rish uchun yurakcha tugmasini bosing.
            </p>
            <Link 
              to="/" 
              className="inline-block bg-[#1B6392] text-white px-8 md:px-10 py-3 rounded-full font-bold hover:bg-[#154d72] transition-all active:scale-95 text-sm md:text-base"
            >
              Mahsulotlarni ko'rish
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            
            {/* 1. DESKTOP KO'RINISHI (Faqat md va undan katta ekranlar uchun) */}
            <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-widest">
                    <th className="p-6 font-bold">Mahsulot</th>
                    <th className="p-6 text-center font-bold">Narxi</th>
                    <th className="p-6 text-center font-bold">Holati</th>
                    <th className="p-6 text-center font-bold">Amallar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <AnimatePresence>
                    {wishlistItems.map((item) => (
                      <motion.tr 
                        key={item.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="hover:bg-blue-50/30 transition-colors group"
                      >
                        <td className="p-6 flex items-center gap-5">
                          <div className="w-20 h-20 flex-shrink-0 border border-gray-100 rounded-xl p-2 bg-white">
                            <img src={item.image} alt="" className="w-full h-full object-contain" />
                          </div>
                          <div className="max-w-[300px]">
                            <span className="font-semibold text-gray-800 block leading-tight">{item.title}</span>
                          </div>
                        </td>
                        <td className="p-6 text-center font-bold text-[#1B6392]">${item.price}</td>
                        <td className="p-6 text-center">
                          <span className="text-xs font-bold text-green-500 bg-green-50 px-3 py-1 rounded-full">Omborda bor</span>
                        </td>
                        <td className="p-6 text-center">
                          <div className="flex justify-center gap-2">
                            <button onClick={() => onAddToCart(item)} className="bg-[#FA8232] text-white px-4 py-2 rounded-full font-bold text-[10px] flex items-center gap-2 hover:bg-[#e0722a]">
                              <FaCartPlus /> SAVATGA
                            </button>
                            <button onClick={() => onRemove(item)} className="text-gray-300 hover:text-red-500 p-2"><FaTimes /></button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* 2. MOBIL KO'RINISHI (Faqat kichik ekranlar uchun) */}
            <div className="md:hidden space-y-4">
              <AnimatePresence>
                {wishlistItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative"
                  >
                    {/* O'chirish tugmasi (O'ng burchakda) */}
                    <button 
                      onClick={() => onRemove(item)}
                      className="absolute top-3 right-3 text-gray-300 p-2"
                    >
                      <FaTimes size={18} />
                    </button>

                    <div className="flex gap-4">
                      {/* Mahsulot rasmi */}
                      <div className="w-20 h-20 flex-shrink-0 bg-gray-50 rounded-lg p-2">
                        <img src={item.image} alt="" className="w-full h-full object-contain" />
                      </div>

                      {/* Mahsulot ma'lumotlari */}
                      <div className="flex-1 pr-6">
                        <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug mb-2">
                          {item.title}
                        </h4>
                        <div className="flex items-center gap-3">
                           <span className="text-base font-bold text-[#1B6392]">${item.price}</span>
                           <span className="text-[10px] text-green-500 font-bold bg-green-50 px-2 py-0.5 rounded">Omborda bor</span>
                        </div>
                      </div>
                    </div>

                    {/* Savatga qo'shish tugmasi (Pastda) */}
                    <button 
                      onClick={() => onAddToCart(item)}
                      className="w-full mt-4 bg-[#FA8232] text-white py-3 rounded-lg font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                      <FaCartPlus /> SAVATGA QO'SHISH
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;