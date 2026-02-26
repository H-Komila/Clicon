import React from 'react';
import { FaStar, FaRegHeart, FaEye, FaCartPlus, FaHeart } from "react-icons/fa";

// Rasmlar importi (O'z joyida qoladi)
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

  const filteredProducts = products.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isXboxMatch = xboxProduct.title.toLowerCase().includes(searchTerm.toLowerCase());
  const isInWishlist = (id) => wishlistItems.some(item => item.id === id);

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        
        {!isXboxMatch && filteredProducts.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <h2 className="text-2xl text-gray-400">Hech qanday mahsulot topilmadi...</h2>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 border rounded-lg overflow-hidden">
            
            {/* XBOX KARTA */}
            {isXboxMatch && (
              <div className="col-span-2 lg:col-span-1 lg:row-span-2 p-4 md:p-6 border relative group">
                <img src={Oyin} alt="Main" className="w-full h-48 md:h-64 object-contain mb-6 transition-all group-hover:scale-105" />
                <div className="space-y-3">
                  <div className="flex text-[#FA8232] text-xs md:text-sm"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                  <h3 className="font-medium text-gray-900 text-sm md:text-base">{xboxProduct.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-500 font-bold text-lg md:text-xl">${xboxProduct.price}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => onAddToWishlist(xboxProduct)} 
                      className={`p-3 rounded transition-all ${isInWishlist(xboxProduct.id) ? 'bg-[#EE5858] text-white' : 'bg-gray-100'}`}
                    >
                      {isInWishlist(xboxProduct.id) ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <button 
                      onClick={() => onAddToCart(xboxProduct)} 
                      className="bg-[#FA8232] text-white px-3 py-2 rounded flex flex-1 items-center justify-center gap-2 text-xs font-bold"
                    >
                      <FaCartPlus /> ADD TO CART
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* KICHIK KARTALAR */}
            {filteredProducts.map((item) => (
              <div key={item.id} className="p-3 md:p-4 border relative group bg-white overflow-hidden flex flex-col justify-between">
                
                {/* Ikonkalar qatlami: Mobil qurilmalarda rasmga tekkanda yoki doimiy ko'rinishi uchun */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all flex items-center justify-center gap-2 z-20 pointer-events-none group-hover:pointer-events-auto group-active:pointer-events-auto">
                  <button 
                    onClick={() => onAddToWishlist(item)} 
                    className={`p-2 md:p-3 rounded-full shadow-lg transition-all ${isInWishlist(item.id) ? 'bg-[#EE5858] text-white' : 'bg-white hover:bg-[#EE5858] hover:text-white'}`}
                  >
                    {isInWishlist(item.id) ? <FaHeart /> : <FaRegHeart />}
                  </button>
                  <button 
                    onClick={() => onAddToCart(item)} 
                    className="bg-[#FA8232] p-2 md:p-3 rounded-full shadow-lg text-white hover:bg-black transition-all"
                  >
                    <FaCartPlus />
                  </button>
                </div>
                
                <div className="h-32 md:h-40 flex items-center justify-center mb-4 transition-all group-hover:scale-105">
                  <img src={item.image} alt={item.title} className="max-h-full object-contain" />
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs md:text-sm text-gray-700 line-clamp-2 min-h-[32px]">{item.title}</h4>
                  <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 font-bold">
                    <span className="text-blue-500 text-sm md:text-base">${item.price}</span>
                    {item.oldPrice && <span className="text-gray-400 line-through text-[10px] md:text-xs">${item.oldPrice}</span>}
                  </div>
                </div>

                {/* Mobil uchun maxsus: Savatga qo'shish tugmasi (faqat kichik ekranlarda ko'rinadi) */}
                <button 
                  onClick={() => onAddToCart(item)}
                  className="mt-3 w-full py-2 bg-gray-50 border border-gray-200 rounded text-[#FA8232] flex items-center justify-center gap-2 text-xs md:hidden"
                >
                  <FaCartPlus /> Savatga
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Article;