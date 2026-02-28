import React from 'react';
import { useTranslation } from "react-i18next";
import { FaStar, FaRegHeart, FaCartPlus, FaHeart } from "react-icons/fa";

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
  const { t } = useTranslation();

  const products = [
    { id: 1, title: t("article.products.bose"), price: "2,300", image: Tell, badge: t("article.badges.soldOut"), badgeColor: "bg-gray-400 text-white" },
    { id: 2, title: t("article.products.phone"), price: "220", image: Tel },
    { id: 3, title: t("article.products.tv"), price: "1,50", oldPrice: "865", image: Ted, badge: t("article.badges.off19"), badgeColor: "bg-[#F3DE6D]" },
    { id: 4, title: t("article.products.sony"), price: "1,200", image: Rasm },
    { id: 5, title: t("article.products.dell"), price: "299", image: Note },
    { id: 6, title: t("article.products.washer"), price: "70", oldPrice: "865.99", image: Dron },
    { id: 7, title: t("article.products.engine"), price: "160", image: Nima, badge: t("article.badges.hot"), badgeColor: "bg-[#EE5858] text-white" },
    { id: 8, title: t("article.products.jbl"), price: "250", oldPrice: "360", image: Nimadir, badge: t("article.badges.off32"), badgeColor: "bg-[#F3DE6D]" },
     { id: 3, title: t("article.products.tv"), price: "1,50", oldPrice: "865", image: Ted, badge: t("article.badges.off19"), badgeColor: "bg-[#F3DE6D]" },
    { id: 4, title: t("article.products.sony"), price: "1,200", image: Rasm },
  ];

  const xboxProduct = { 
    id: 99, 
    title: t("article.products.xbox"), 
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
          <div className="text-center py-20 border-2 border-gray-400 border-dashed rounded-2xl">
            <h2 className="text-2xl text-gray-400">{t("article.notFound")}</h2>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 border border-gray-400 rounded-lg overflow-hidden">
            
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
                      <FaCartPlus /> {t("article.addToCart")}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* KICHIK KARTALAR */}
            {filteredProducts.map((item) => (
              <div key={item.id} className="p-3 md:p-4 border relative group bg-white overflow-hidden flex flex-col justify-between">
                
                {/* Badge (Badge mavjud bo'lsa ko'rsatiladi) */}
                {item.badge && (
                  <div className={`absolute top-2 left-2 px-2 py-1 text-[10px] font-bold rounded ${item.badgeColor} z-10`}>
                    {item.badge}
                  </div>
                )}

                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2 z-20 pointer-events-none group-hover:pointer-events-auto">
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

                {/* Mobil uchun tugma */}
                <button 
                  onClick={() => onAddToCart(item)}
                  className="mt-3 w-full py-2 bg-gray-50 border border-gray-200 rounded text-[#FA8232] flex items-center justify-center gap-2 text-xs md:hidden"
                >
                  <FaCartPlus /> {t("article.addToCartMobile")}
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