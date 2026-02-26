import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTimes, FaPlus, FaMinus, FaTrashAlt } from 'react-icons/fa';

const ShoppingCart = ({ cartItems, onRemove, onUpdateQuantity, onClearCart }) => {
  const navigate = useNavigate();

  // Jami summani hisoblash
  const subtotal = cartItems.reduce((acc, item) => {
    const price = parseFloat(item.price.toString().replace(/,/g, '')) || 0;
    return acc + (price * item.quantity);
  }, 0);

  // Checkout tugmasi uchun funksiya
  const handleCheckout = () => {
    alert("Buyurtmangiz qabul qilindi! Xarid uchun rahmat.");
    onClearCart(); // Savatni tozalash
    navigate("/"); // Asosiy sahifaga qaytish
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg shadow-sm border">
            <div className="mb-6 flex justify-center">
                <div className="bg-gray-100 p-6 rounded-full">
                    <FaTrashAlt size={40} className="text-gray-300" />
                </div>
            </div>
            <h2 className="text-2xl font-bold mb-2">Savatchangiz bo'sh</h2>
            <p className="text-gray-500 mb-6">Hali hech narsa qo'shmadingiz</p>
            <Link to="/" className="inline-block bg-[#FA8232] text-white px-8 py-3 rounded-md font-bold hover:bg-orange-600 transition-all">
               XARID QILISHNI BOSHLASH
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Mahsulotlar jadvali */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="p-6 border-b flex justify-between items-center">
                <h2 className="font-bold">Items in Cart ({cartItems.length})</h2>
                <button 
                  onClick={onClearCart}
                  className="text-red-500 text-sm flex items-center gap-2 hover:underline"
                >
                  <FaTrashAlt size={12}/> Savatni tozalash
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-wider">
                      <th className="px-6 py-4">Products</th>
                      <th className="px-6 py-4 text-center">Price</th>
                      <th className="px-6 py-4 text-center">Quantity</th>
                      <th className="px-6 py-4 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {cartItems.map((item) => {
                      const itemPrice = parseFloat(item.price.toString().replace(/,/g, '')) || 0;
                      return (
                        <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-6 flex items-center gap-4">
                            <button 
                              onClick={() => onRemove(item.id)}
                              className="text-gray-300 hover:text-red-500 transition-colors"
                            >
                              <FaTimes />
                            </button>
                            <img src={item.image} alt={item.title} className="w-16 h-16 border rounded object-contain p-2 bg-white"/>
                            <p className="font-medium text-sm max-w-[200px] truncate">{item.title}</p>
                          </td>
                          <td className="px-6 py-6 text-center font-medium text-gray-700">${item.price}</td>
                          <td className="px-6 py-6">
                            <div className="flex items-center justify-center border rounded-md w-28 mx-auto p-1">
                              <button 
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="p-2 hover:bg-gray-100 rounded text-gray-500"
                                disabled={item.quantity <= 1}
                              >
                                <FaMinus size={10} />
                              </button>
                              <span className="flex-1 text-center font-bold">{item.quantity}</span>
                              <button 
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="p-2 hover:bg-gray-100 rounded text-gray-500"
                              >
                                <FaPlus size={10} />
                              </button>
                            </div>
                          </td>
                          <td className="px-6 py-6 text-right font-bold text-blue-600">
                            ${(itemPrice * item.quantity).toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              <div className="p-6 bg-gray-50 flex justify-between">
                 <Link to="/" className="text-[#1B6392] font-bold flex items-center gap-2 hover:gap-3 transition-all">
                    ← CONTINUE SHOPPING
                 </Link>
              </div>
            </div>

            {/* Summary qismi */}
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-lg shadow-sm border h-fit">
                <h3 className="text-lg font-bold mb-6">Order Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span> 
                    <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span> 
                    <span className="text-green-500 font-bold">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Tax</span> 
                    <span className="font-bold text-gray-900">$0.00</span>
                  </div>
                </div>
                <hr className="my-6" />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span> 
                  <span className="text-[#1B6392]">${subtotal.toFixed(2)} USD</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-[#FA8232] text-white py-4 rounded-md font-bold mt-8 hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all flex items-center justify-center gap-2 uppercase"
                >
                  PROCEED TO CHECKOUT <span className="text-xl">→</span>
                </button>
              </div>
              
              {/* Kupon qismi */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                 <h4 className="font-bold mb-4">Coupon Code</h4>
                 <div className="flex">
                    <input type="text" placeholder="Enter code" className="flex-1 border p-2 rounded-l-md outline-none focus:border-orange-400" />
                    <button className="bg-gray-800 text-white px-4 rounded-r-md font-bold text-sm">APPLY</button>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;