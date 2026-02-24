import React, { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext';

const PriceFilter = ({ selectedPrice, setSelectedPrice, handlePriceRangeReady }) => {

    const { initialProducts } = useContext(CartContext);

    const [minPrice, setMinPrice] = useState();
    const [maxPrice, setMaxPrice] = useState();

    const [hasCalculated, setHasCalculated] = useState(false);

    useEffect(() => {
        if (initialProducts.length > 0 && !hasCalculated) {
            const prices = initialProducts.map((item) => item.price);
            const min = Math.floor(Math.min(...prices));
            const max = Math.ceil(Math.max(...prices));

            setMinPrice(min);
            setMaxPrice(max);
            setSelectedPrice([min, max]);

            if (handlePriceRangeReady) {
                handlePriceRangeReady(min, max);
            }

            setHasCalculated(true);
        }
    }, [initialProducts, setSelectedPrice, handlePriceRangeReady]);


    const handleSliderChange = (e) => {
        const newPrice = parseFloat(e.target.value);
        setSelectedPrice([minPrice, newPrice]);
    };

    return <>

        <div className="flex justify-between items-center mb-1">
            <span className="text-[#ff8600] font-bold text-md">
                ${selectedPrice[0]}
            </span>
            <span className="text-[#ff8600] font-bold text-md">
                ${selectedPrice[1]}
            </span>
        </div>

        <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={selectedPrice[1]}
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#ff8600]"
        />

        <div className="flex justify-between text-white text-md mt-1">
            <span>${minPrice}</span>
            <span>${maxPrice}</span>
        </div>

        <button
            onClick={() => setSelectedPrice([minPrice, maxPrice])}
            className="w-full py-2 text-sm text-[#ff8600] border border-[#ff8600] rounded-lg hover:bg-[#ff8600] hover:text-white transition-colors cursor-pointer mt-4"
        >
            Reset Price
        </button>
    </>
}

export default PriceFilter