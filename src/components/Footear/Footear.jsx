import React from 'react';
import { Link } from 'react-router-dom';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import Logo from "../Nav/images/logo.png"; // Logo yo'lini o'zingizga moslang

const Footer = () => {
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
              <p className="text-gray-400 text-sm">Customer Support:</p>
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
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Top Category</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Computer & Laptop</li>
              <li className="hover:text-white cursor-pointer transition-colors">SmartPhone</li>
              <li className="hover:text-white cursor-pointer transition-colors">Headphone</li>
              <li className="hover:text-white cursor-pointer transition-colors">Accessories</li>
              <li className="hover:text-white cursor-pointer transition-colors">Camera & Photo</li>
              <li className="hover:text-white cursor-pointer transition-colors">TV & Homes</li>
              <li className="text-orange-500 font-bold mt-4 cursor-pointer flex items-center gap-2 group">
                Browse All Product <span className="group-hover:translate-x-1 transition-transform">→</span>
              </li>
            </ul>
          </div>

          {/* 3. Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Shop Product</li>
              <li className="hover:text-white cursor-pointer transition-colors">Shopping Cart</li>
              <li className="hover:text-white cursor-pointer transition-colors">Wishlist</li>
              <li className="hover:text-white cursor-pointer transition-colors">Compare</li>
              <li className="hover:text-white cursor-pointer transition-colors">Track Order</li>
              <li className="hover:text-white cursor-pointer transition-colors">Customer Help</li>
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
            </ul>
          </div>

          {/* 4. Download App */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Download App</h4>
            <div className="space-y-4">
              {/* Google Play */}
              <button className="w-full bg-[#24282C] hover:bg-gray-700 transition-colors flex items-center gap-4 p-4 rounded-md group">
                <FaGooglePlay size={32} className="text-white group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">Get it now</p>
                  <p className="text-sm font-bold">Google Play</p>
                </div>
              </button>
              {/* App Store */}
              <button className="w-full bg-[#24282C] hover:bg-gray-700 transition-colors flex items-center gap-4 p-4 rounded-md group">
                <FaApple size={32} className="text-white group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase">Get it now</p>
                  <p className="text-sm font-bold">App Store</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* 5. Popular Tags */}
        <div className="border-t border-gray-800 pt-10">
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Popular Tag</h4>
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
          <p>Kinbo eCommerce Template © 2026. Design by Templatecookie</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;