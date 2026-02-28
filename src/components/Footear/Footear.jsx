import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import Logo from "../Nav/images/logo.png";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#191C1F] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Logo va Kontakt */}
          <div className="space-y-6">
            <Link to="/">
              <img src={Logo} alt="Clicon Logo" className="h-10" />
            </Link>
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">{t("footer.support")}</p>
              <p className="text-lg font-medium">(629) 555-0129</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              4517 Washington Ave. <br />
              Manchester, Kentucky 39495
            </p>
            <p className="font-medium hover:text-orange-500 cursor-pointer transition-colors">
              info@kinbo.com
            </p>
          </div>

          {/* 2. Top Category */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">{t("footer.topCategory")}</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.categories.computer")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.categories.smartphone")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.categories.headphone")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.categories.accessories")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.categories.camera")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.categories.tv")}</li>
              <li className="text-orange-500 font-bold mt-4 cursor-pointer flex items-center gap-2 group">
                {t("footer.browseAll")} <span className="group-hover:translate-x-1 transition-transform">→</span>
              </li>
            </ul>
          </div>

          {/* 3. Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">{t("footer.quickLinks")}</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.links.shop")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.links.cart")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.links.wishlist")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.links.compare")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.links.track")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.links.help")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("footer.links.about")}</li>
            </ul>
          </div>

          {/* 4. Download App */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">{t("footer.downloadApp")}</h4>
            <div className="space-y-4">
              {/* Google Play */}
              <button className="w-full bg-[#24282C] hover:bg-gray-700 transition-colors flex items-center gap-4 p-4 rounded-md group">
                <FaGooglePlay size={32} className="text-white group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">{t("footer.getNow")}</p>
                  <p className="text-sm font-bold">Google Play</p>
                </div>
              </button>
              {/* App Store */}
              <button className="w-full bg-[#24282C] hover:bg-gray-700 transition-colors flex items-center gap-4 p-4 rounded-md group">
                <FaApple size={32} className="text-white group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">{t("footer.getNow")}</p>
                  <p className="text-sm font-bold">App Store</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* 5. Popular Tags */}
        <div className="border-t border-gray-800 pt-10">
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">{t("footer.popularTag")}</h4>
          <div className="flex flex-wrap gap-2">
            {["Game", "iPhone", "TV", "Asus Laptops", "Macbook", "SSD", "Graphics Card", "Power Bank", "Smart TV", "Speaker", "Tablet", "Microwave", "Samsung"].map((tag) => (
              <span 
                key={tag} 
                className="px-4 py-2 bg-transparent border border-gray-700 rounded-sm text-sm text-gray-400 hover:text-white hover:border-white cursor-pointer transition-all"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 6. Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>{t("footer.copyright")}</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">{t("footer.privacy")}</span>
            <span className="hover:text-white cursor-pointer">{t("footer.terms")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;