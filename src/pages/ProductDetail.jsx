import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams } from "react-router-dom";
import { CartContext } from '../context/CartContext';
import { MdKeyboardArrowLeft } from "react-icons/md";
import { TiShoppingCart } from "react-icons/ti";

const ProductDetail = () => {

    const { initialProducts, addToCart, cart } = useContext(CartContext);

    // console.log(initialProducts);

    const { id } = useParams();

    const [product, setProduct] = useState();

    useEffect(() => {
        if (initialProducts.length > 0) {
            setProduct(initialProducts.find((data) => data.id == id));
        }
    }, [id, initialProducts]);

    // console.log(cart);

    return (
        <div className="container mx-auto px-4 md:px-8 bg-[#202020] rounded-2xl shadow-2xl my-8 p-6 md:p-12 border border-gray-800">
            <Link to={"/"}>
                <button className="cursor-pointer flex items-center text-gray-400 hover:text-[#ff8600] transition duration-150 mb-12 font-semibold text-lg">
                    <MdKeyboardArrowLeft className="w-6 h-6 mr-1" />
                    <span>Back to all Dishes</span>
                </button>
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-1">
                <div className="w-full pr-20">
                    <img
                        src={product?.image}
                        alt={product?.name}
                        className="w-full h-auto object-cover rounded-2xl shadow-2xl shadow-gray-950/50 border-4 border-gray-800"
                    />
                </div>
                <div>
                    <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight tracking-tighter">
                        {product?.name}
                    </h1>
                    <p className="text-3xl font-extrabold text-[#ff8600] mb-6">
                        ${product?.price.toFixed(2)}
                    </p>
                    <h2 className="text-xl font-bold text-gray-200 mb-2 border-b border-e-orange-900/50 pb-2 flex items-center space-x-2">
                        <span>Ingredients:</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        {product?.ingredients.join(', ')}
                    </p>
                    <h2 className="text-xl font-bold text-gray-200 mb-2 border-b border-e-orange-900/50 pb-2 flex items-center space-x-2">
                        <span>Instructions:</span>
                    </h2>
                    <ol className='list-decimal list-inside space-y-2 text-gray-400 text-lg leading-relaxed mb-6'>
                        {product?.instructions.map((instruction, index) => (
                            <li key={index}>{instruction}</li>
                        ))}
                    </ol>
                    <div
                        onClick={() => addToCart(product)}
                        className="space-y-4 flex justify-center items-center flex-col"
                    >
                        <button className="w-full py-3 bg-[#ff8600] text-white font-bold rounded-full cursor-pointer transition duration-300 flex items-center justify-center space-x-2 transform uppercase tracking-wider border-2 border-[#ff8600] hover:bg-transparent">
                            <TiShoppingCart className="w-6 h-6" />
                            <span>Add to Cart</span>
                        </button>
                        <Link
                            to={"/"}
                            className="w-full py-3 border-2 border-[#ff8600] text-[#ff8600] font-bold rounded-full cursor-pointe transition duration-300 uppercase tracking-wider text-center hover:bg-[#ff8600] hover:text-white"
                        >
                            Keep Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetail