import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLocationDot, FaChevronDown, FaPhone } from "react-icons/fa6"; 
import { IoGitCompareSharp } from "react-icons/io5";
import { RiCustomerServiceFill } from "react-icons/ri";
import { CiCircleInfo } from "react-icons/ci";

const Header = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  // Barcha menyu elementlari
  const menuItems = [
    { id: 1, icon: <FaLocationDot />, label: t("header.title1") },
    { id: 2, icon: <IoGitCompareSharp />, label: t("header.title2") },
    { id: 3, icon: <RiCustomerServiceFill />, label: t("header.title3") },
    { id: 4, icon: <CiCircleInfo />, label: t("header.title4") },
  ];

  return (
    <nav className="w-full bg-white border-b py-3 shadow-sm relative z-1">
      <div className="container mx-auto px-4 flex justify-between items-center">
        
        {/* CHAP TOMON: Kategoriya/Til Select (Mobil versiyada hamma narsa shuni ichida) */}
        <div className="relative">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-100 transition-all"
          >
            <span>{t("header.title") || "Kategoriyalar"}</span>
            <FaChevronDown className={`text-[10px] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 mt-2 w-64 bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden z-[1000]"
              >
                {/* Faqat mobil qurilmada ko'rinadigan qism (Menu elementlari) */}
                <div className="lg:hidden border-b border-gray-100 bg-gray-50/50">
                  {menuItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center gap-3 p-3 hover:bg-white cursor-pointer transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-blue-500">{item.icon}</span>
                      <span className="text-sm text-gray-700">{item.label}</span>
                    </div>
                  ))}
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* O'RTA: Desktop Menyu (Faqat katta ekranda ko'rinadi) */}
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <div key={item.id} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">
              <span className="text-blue-500">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* O'NG TOMON: Telefon raqami */}
        <div className="flex items-center gap-2">
          <FaPhone className="text-blue-500 text-sm" />
          <span className="font-bold text-sm text-gray-800 whitespace-nowrap">+1-202-555-0104</span>
        </div>

      </div>
      
      {/* Click outside yopish uchun (ixtiyoriy) */}
      {isOpen && <div className="fixed inset-0 z-[-1]" onClick={() => setIsOpen(false)}></div>}
    </nav>
  );
};

export default Header;