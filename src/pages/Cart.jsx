import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";
import { LuZap } from "react-icons/lu";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import empty_cart from '../assets/empty-cart.png'

const Cart = () => {

  const { cart, cartTotal, cartCount, deliveryCharge, estimatedTotal } = useContext(CartContext);

  // console.log(cart);

  if (cart.length === 0) {
    return <div className="container mx-auto px-4 md:px-8 pt-30 text-center flex items-center flex-col">
      <img src={empty_cart} className="w-50 mb-6" alt="empty_cart" />
      <h2 className="text-4xl font-bold text-white mb-6">
        Cart is empty
      </h2>
      <Link to='/' className="text-gray-400 hover:text-[#ff8600] transition duration-150 font-semibold text-lg underline">Continue Shopping</Link>
    </div>;
  }

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">
      <div className="flex items-center mb-10">
        <Link
          to={"/"}
          className="flex items-center text-gray-400 hover:text-[#ff8600] transition duration-150 font-semibold text-lg"
        >
          <FaChevronLeft className="w-6 h-6 mr-1" />
          <span>Back to Store</span>
        </Link>
      </div>

      <h2 className="text-4xl font-extrabold text-white mb-10 tracking-tight">
        Shopping Cart: {cartCount} items
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {
            cart.map((item) => {
              return <CartItem key={item.id} item={item} />
            })
          }
        </div>
        <div className="lg:col-span-1 p-8 bg-[#202020] rounded-2xl shadow-2xl border-1-4 sticky top-20 h-fit border border-gray-800">
          <h3 className="text-3xl font-bold text-white mb-5 border-b border-y-gray-700 pb-3 flex items-center space-x-2">
            <div className="flex justify-between">
              <span className="w-6 h-6 text-[#ff8600]">₹</span>
              <span>Order Total</span>
            </div>
          </h3>
          <div className="space-y-4 text-white">
            <div className="flex justify-between text-xl">
              <span>SubTotal:</span>
              <span className="font-semibold text-white">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            {cartTotal > 0 ? <div className="flex justify-between text-xl">
              <span>Shipping (Express):</span>
              {cartTotal > 100 ? <span className="font-semibold text-green-400">Free</span> : <span className="font-semibold text-white">${deliveryCharge}</span>}
            </div> : ''}
            {cartTotal > 0 && cartTotal < 100 ? <p className="text-sm font-normal italic text-gray-400">Order above $100 for free shipping</p> : ''}
            <div className="flex justify-between pt-6 border-t border-gray-700">
              <span className="text-2xl font-bold text-white">
                Estimated Total:
              </span>
              <span className="text-2xl font-bold text-[#ff8600]">
                ${estimatedTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <Link
            to={"/Checkout"}
            className="w-full py-3 bg-[#ff8600] text-white font-bold rounded-full cursor-pointer transition duration-300 flex items-center justify-center space-x-2 transform uppercase tracking-wider border-2 border-[#ff8600] hover:bg-transparent mt-5"
          >
            <LuZap className="w-6 h-6" />
            <span>Checkout</span>
          </Link>

          <p className="text-xs text-gray-400 text-center mt-4">
            All transactions are encrypted and secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
