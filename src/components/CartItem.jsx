import React, { useContext } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartItem = ({ item }) => {

  const { addToCart, removeFromCart } = useContext(CartContext);

  const increaseQ = () => addToCart(item);
  const descreaseQ = () => removeFromCart(item.id);

  return (
    <div className="flex flex-col items-center sm:flex-row justify-between p-4 sm:p-6 mb-4 bg-[#202020] rounded-xl shadow-2xl border-gray-800 transition duration-300 hover:border-orange-600/50">
      <div className="flex items-center space-x-4 w-full sm:w-auto">
        <img
          src={item.image}
          alt={item.name}
          className="w-24 h-24 object-cover rounded-lg border-2 border-gray-700"
        />
        <div className="grow">
          <Link to={`/product/${item.id}`} className="text-xl font-bold text-white line-clamp-1 mb-1 hover:text-[#ff8600] duration-300 cursor-pointer">
            {item.name}
          </Link>
          <p className="text-lg text-[#ff8600] font-semibold">
            ${item.price.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end w-full sm:w-2/5 sm:mt-0 space-x-4">
        <div
          className="flex items-center border border-gray-700 rounded-full 
        overflow-hidden shadow-lg"
        >
          <button onClick={descreaseQ}
            className=" p-2 text-gray-400 bg-gray-800 hover:bg-gray-700
           transition duration-150 w-8 h-8 items-center justify-center cursor-pointer"
          >
            -
          </button>
          <span className="px-3 text-base font-bold text-white bg-gray-800">
            {item.quantity}
          </span>
          <button onClick={increaseQ}
            className=" p-2 text-gray-400 bg-gray-800 hover:bg-gray-700
           transition duration-150 w-8 h-8 items-center justify-center cursor-pointer"
          >
            +
          </button>
        </div>
        <p className="font-extrabold text-[#ff8600] w-24 text-right hidden md:block">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        <button onClick={() => removeFromCart(item.id, true)}
          className="p-3 bg-red-800/20 text-red-400 rounded-full hover:bg-red-800/40 transition duration-150 shadow-md cursor-pointer"
        >
          <IoMdCloseCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
