import React, { useContext } from 'react'
import { Link } from "react-router-dom";
import { CartContext } from '../context/CartContext'

const ProductCard = ({ item }) => {
    const { addToCart, cartCount } = useContext(CartContext);
    // console.log(cartCount);
    return (
        <div className='backdrop-filter backdrop-blur-[26.368392944335938px] border-[0.66px] border-[#ffffff30] rounded-2xl p-4 flex'>
            <img src={item.image} alt={item.name} className='w-[133px] h-[133px] object-cover rounded-full' />
            <div className='w-[calc(100%-133px)] pl-4 flex flex-col justify-between'>
                <Link to={`/product/${item.id}`} className='font-semibold text-[20px] leading-[25px] text-white hover:text-[#ff8600] duration-200 ease-in'>{item.name}</Link>
                <div className='inline-flex flex-col gap-3 items-end'>
                    <span className='rounded-sm bg-[#ff8600] p-1.5 text-white text-[16px] font-semibold leading-[100%] w-max'>${item.price}</span>
                    <button onClick={() => addToCart(item)} className='rounded-sm bg-[#ff8600] px-2.5 py-1.5 text-white text-[16px] font-semibold leading-[100%] cursor-pointer w-max hover:bg-[#323334] duration-200 ease-in'>Add to Cart</button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard