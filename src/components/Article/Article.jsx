import React from 'react';
import { FaStar, FaRegHeart, FaEye, FaCartPlus, FaHeart } from "react-icons/fa";

// Rasmlar importi
import Rasm from "./images/blut.png";
import Dron from "./images/dron.png";
import Nima from "./images/nima.png";
import Nimadir from "./images/nimadir.png";
import Note from "./images/note.png";
import Oyin from "./images/oyin.png";
import Ted from "./images/ted.png";
import Tel from "./images/tel.png";
import Tell from "./images/tell.png";

const Article = ({ onAddToCart, onAddToWishlist, wishlistItems = [], searchTerm = "" }) => {
  const products = [
    { id: 1, title: "Bose Sport Earbuds - Wireless Earphones...", price: "2,300", image: Tell, badge: "SOLD OUT", badgeColor: "bg-gray-400 text-white" },
    { id: 2, title: "Simple Mobile 4G LTE Prepaid Smartphone", price: "220", image: Tel },
    { id: 3, title: "4K UHD LED Smart TV with Chromecast...", price: "1,50", oldPrice: "865", image: Ted, badge: "19% OFF", badgeColor: "bg-[#F3DE6D]" },
    { id: 4, title: "Sony DSCHX8 High Zoom Point & Shoot...", price: "1,200", image: Rasm },
    { id: 5, title: "Dell Optiplex 7000x7480 All-in-One Computer", price: "299", image: Note },
    { id: 6, title: "Portable Washing Machine, 11lbs capacity", price: "70", oldPrice: "865.99", image: Dron },
    { id: 7, title: "2-Barrel Carburetor Carb 2100 Engine", price: "160", image: Nima, badge: "HOT", badgeColor: "bg-[#EE5858] text-white" },
    { id: 8, title: "JBL FLIP 4 - Waterproof Portable Bluetooth", price: "250", oldPrice: "360", image: Nimadir, badge: "32% OFF", badgeColor: "bg-[#F3DE6D]" },
    { id: 2, title: "Simple Mobile 4G LTE Prepaid Smartphone", price: "220", image: Tel },
    { id: 3, title: "4K UHD LED Smart TV with Chromecast...", price: "1,50", oldPrice: "865", image: Ted, badge: "19% OFF", badgeColor: "bg-[#F3DE6D]" },
  ];

  const xboxProduct = { 
    id: 99, 
    title: "Xbox Series S - 512GB SSD Console with Wireless Controller", 
    price: "442.12", 
    image: Oyin 
  };

  // 1. Qidiruv bo'yicha filtrlash funksiyasi
  const filteredProducts = products.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 2. Xbox qidiruvga mos kelishini tekshirish
  const isXboxMatch = xboxProduct.title.toLowerCase().includes(searchTerm.toLowerCase());

  // Mahsulot tanlanganmi yoki yo'qligini tekshirish
  const isInWishlist = (id) => wishlistItems.some(item => item.id === id);

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Agar hech narsa topilmasa xabar chiqarish */}
        {!isXboxMatch && filteredProducts.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <h2 className="text-2xl text-gray-400">Hech qanday mahsulot topilmadi...</h2>
            <p className="text-gray-500">Boshqa so'z bilan qidirib ko'ring.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border rounded-lg overflow-hidden">
            
            {/* KATTA KARTA (Xbox) - Faqat qidiruvga mos kelsa chiqadi */}
            {isXboxMatch && (
              <div className="lg:col-span-1 lg:row-span-2 p-6 border relative group">
                <img src={Oyin} alt="Main" className="w-full h-64 object-contain mb-6 group-hover:scale-105 transition-all" />
                <div className="space-y-4">
                  <div className="flex text-[#FA8232] text-sm"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                  <h3 className="font-medium text-gray-900">{xboxProduct.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 line-through">$865.99</span>
                    <span className="text-blue-500 font-bold text-xl">${xboxProduct.price}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onAddToWishlist(xboxProduct)} 
                      className={`p-3 rounded transition-all ${isInWishlist(xboxProduct.id) ? 'bg-[#EE5858] text-white' : 'bg-gray-100 hover:bg-[#EE5858] hover:text-white'}`}
                    >
                      {isInWishlist(xboxProduct.id) ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <button onClick={() => onAddToCart(xboxProduct)} className="bg-[#FA8232] text-white px-4 py-2 rounded flex items-center gap-2">
                      <FaCartPlus /> ADD TO CART
                    </button>
                    <button className="p-3 bg-gray-100 rounded hover:bg-blue-500 hover:text-white transition-all"><FaEye /></button>
                  </div>
                </div>
              </div>
            )}

            {/* KICHIK KARTALAR - Filtrdan o'tganlari chiqadi */}
            {filteredProducts.map((item) => (
              <div key={item.id} className="p-4 border relative group bg-white overflow-hidden">
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3 z-20">
                  <button 
                    onClick={() => onAddToWishlist(item)} 
                    className={`p-3 rounded-full shadow-lg transition-all ${isInWishlist(item.id) ? 'bg-[#EE5858] text-white' : 'bg-white hover:bg-[#EE5858] hover:text-white'}`}
                  >
                    {isInWishlist(item.id) ? <FaHeart /> : <FaRegHeart />}
                  </button>
                  <button onClick={() => onAddToCart(item)} className="bg-[#FA8232] p-3 rounded-full shadow-lg text-white hover:bg-black transition-all"><FaCartPlus /></button>
                  <button className="bg-white p-3 rounded-full shadow-lg hover:bg-blue-500 hover:text-white transition-all"><FaEye /></button>
                </div>
                
                <div className="h-40 flex items-center justify-center mb-4 transition-all group-hover:blur-[1px]">
                  <img src={item.image} alt={item.title} className="max-h-full object-contain" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm text-gray-700 line-clamp-2">{item.title}</h4>
                  <div className="flex items-center gap-2 font-bold">
                    <span className="text-blue-500">${item.price}</span>
                    {item.oldPrice && <span className="text-gray-400 line-through text-xs">${item.oldPrice}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Article;