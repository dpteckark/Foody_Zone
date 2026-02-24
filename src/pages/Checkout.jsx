import React, { useContext, useState } from "react";
import { GoPackage } from "react-icons/go";
import { FaMapMarkerAlt } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { useNavigate } from 'react-router-dom';

const Checkout = () => {

    const navigate = useNavigate();

    const { cart, cartTotal, estimatedTotal, deliveryCharge, clearCart } = useContext(CartContext);

    const [isConfirm, setisConfirm] = useState(false);

    const [formData, setFormData] = useState({
        first_Name: '',
        last_Name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        postalCode: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        clearCart();
        setisConfirm(true);
        // console.log(formData);
        navigate('/order-confirmed', { state: { formData } });
    };

    return (
        <div className="container mx-auto px-4 md:px-8 pt-8">
            <h2 className="text-5xl font-extrabold text-white mb-10 tracking-tight">
                Finalize Order
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 p-8 bg-[#202020] rounded-2xl shadow-2xl border border-gray-800">
                    <h3 className="text-3xl font-bold text-white mb-6 flex items-center space-x-3 border-b border-gray-700 pb-4">
                        <FaMapMarkerAlt className="w-7 h-7 text-[#ff8600]" />
                        <span>Shipping Information</span>
                    </h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-5">
                            {
                                Object.keys(formData).map((item) => {
                                    return (
                                        <div key={item} className="col-span-1 space-y-4">
                                            <label
                                                htmlFor={item}
                                                className="block text-sm font-semibold text-gray-300 capitalize mb-1"
                                            >
                                                {item == 'first_Name' ? 'First Name' : item && item == 'last_Name' ? 'Last Name' : item && item == 'postalCode' ? 'Pin code' : item}
                                            </label>
                                            <input
                                                type={item === "postalCode" || item === "phone" ? "number" : "text"}
                                                id={item}
                                                name={item}
                                                required
                                                onChange={handleChange}
                                                className="mt-1 block w-full px-5 py-3 border border-gray-700 rounded-xl shadow-inner text-white bg-[#282828] placeholder-gray-500"
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3 bg-[#ff8600] text-white font-bold rounded-full cursor-pointer transition duration-300 flex items-center justify-center space-x-2 transform uppercase tracking-wider border-2 border-[#ff8600] hover:bg-transparent mt-10"
                        >
                            Pay and Confirm Order (${estimatedTotal.toFixed(2)})
                        </button>
                    </form>
                </div>
                {/* Order Summary in Checkout */}
                <div className="lg:col-span-1 p-8 bg-[#202020] rounded-2xl shadow-2xl border-1-4 sticky top-20 h-fit border border-gray-800">
                    <h3 className="text-3xl font-bold text-white mb-5 border-b border-y-gray-700 pb-3 flex items-center space-x-2">
                        <GoPackage className="w-6 h-6 text-[#ff8600]" />
                        <span>Summary</span>
                    </h3>
                    <div className="space-y-4 text-white">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between text-base border-b border-gray-800 pb-2"
                            >
                                <span className="trucate text-white">{item.name}</span>
                                <span className="font-medium text-white">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                        <div className="space-y-4 text-white">
                            <div className="flex justify-between text-xl">
                                <span>SubTotal :</span>
                                <span className="font-semibold text-[#ff8600]">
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
                                    Total:
                                </span>
                                <span className="text-3xl font-bold text-[#ff8600]">
                                    ${estimatedTotal.toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
