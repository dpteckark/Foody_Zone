import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

const CuisineFilter = ({ selectedCuisines, setSelectedCuisines }) => {

    // GET PRODUCTS FROM GLOBAL CONTEXT
    const { initialProducts } = useContext(CartContext);

    // EXTRACT UNIQUE CUISINES FROM PRODUCTS
    const cuisines = [
        ...new Set(
            initialProducts
                .flatMap(item => item.cuisine)
                .filter(cuisine => cuisine !== "Pakistani")
        )
    ];

    // HANDLE CHECKBOX CHANGE
    const handleCheckboxChange = (cuisine) => {
        const newSelected = new Set(selectedCuisines);

        if (newSelected.has(cuisine)) {
            newSelected.delete(cuisine);
        } else {
            newSelected.add(cuisine);
        }

        setSelectedCuisines(newSelected);
    };

    return (
        <>
            <div className="flex flex-wrap gap-3 border-b border-[#ffffff30] pb-4">
                {cuisines.map((cuisine, index) => {
                    return (
                        <label key={index} className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedCuisines.has(cuisine)}
                                onChange={() => handleCheckboxChange(cuisine)}
                                className="w-4 h-4 accent-[#ff8600] cursor-pointer"
                            />
                            <span className="text-white font-semibold text-lg capitalize">
                                {cuisine}
                            </span>
                        </label>
                    );
                })}
            </div>
        </>
    );
};

export default CuisineFilter;