import React, { useContext, useState } from 'react'
import { GrRestaurant } from "react-icons/gr";
import { TiShoppingCart } from "react-icons/ti";
// import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";
import { CartContext } from '../context/CartContext';

const Navbar = () => {

    const { cartCount, cartItemsCount } = useContext(CartContext);

    return (
        <nav className='py-3 sm:py-4 sticky top-0 z-50 shadow-lg bg-[#151515]'>
            <div className="container mx-auto px-3 sm:px-4 lg:px-8">
                <div className="flex items-center justify-between gap-3 sm:gap-4 md:gap-6">

                    {/* Logo */}
                    <Link to="/" className="logo flex items-center gap-1 sm:gap-2 shrink-0 group">
                        <span className="p-1.5 sm:p-2 rounded-lg bg-[#ff8600]">
                            <GrRestaurant className="w-5 h-5 sm:w-6 sm:h-6 md:w-10 md:h-10 text-white" />
                        </span>
                        <span className="text-xs sm:text-sm md:text-xl font-bold">
                            <span className="text-white">Foo</span>
                            <span className="text-[#ff8600]">dy</span>
                        </span>
                    </Link>

                    {/* Search Bar and Cart */}
                    {/* <div className='flex items-center min-w-0'>
                        <div className='relative mr-5 w-[300px]'>
                            <input
                                type="text"
                                placeholder="Search..."
                                className='w-full px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 outline-none bg-transparent text-xs sm:text-sm md:text-base border border-[#ff8600] rounded-lg text-white placeholder:text-gray-400 focus:border-gray-400 transition-color'
                            />
                            <button className='absolute right-2 sm:right-3 top-1/2 -translate-y-1/2'>
                                <CiSearch className="text-lg sm:text-xl md:text-2xl text-white hover:text-[#ff8600] transition-colors cursor-pointer" />
                            </button>
                        </div> */}
                        <Link to="/cart" className="relative shrink-0 group">
                            <TiShoppingCart className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 text-[#ff8600] group-hover:scale-110 transition-transform duration-300" />
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1 sm:px-2 py-0.5 sm:py-1 text-xs font-bold bg-white text-[#ff8600] transform translate-x-1/2 -translate-y-1/2 rounded-full min-w-[18px] sm:min-w-[24px] h-[16px] sm:h-[20px] group-hover:bg-[#ff8600] group-hover:text-white transition-colors duration-200 ease-in">
                                {cartItemsCount}
                            </span>
                        </Link>
                    {/* </div> */}
                </div>
            </div>
        </nav>
    )
}

export default Navbar