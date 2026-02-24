import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

const MealTypeFilter = ({selectedMealTypes, setSelectedMealTypes}) => {

    const { initialProducts } = useContext(CartContext);

    const mealtypes = [
        ...new Set(initialProducts.flatMap((item) => item.mealType)),
    ];

    const handleCheckboxChange = (mealType) => {
        const newSelected = new Set(selectedMealTypes);

        if (newSelected.has(mealType)) {
            newSelected.delete(mealType);
        } else {
            newSelected.add(mealType);
        }

        setSelectedMealTypes(newSelected);
    };

    return (
        <>
            <div className="flex flex-wrap gap-3 border-b border-[#ffffff30] pb-4">
                {mealtypes.map((mealType, index) => {
                    return (
                        <label key={index} className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedMealTypes.has(mealType)}
                                onChange={() => handleCheckboxChange(mealType)}
                                className="w-4 h-4 accent-[#ff8600] cursor-pointer"
                            />
                            <span className="text-white font-semibold text-lg capitalize">
                                {mealType}
                            </span>
                        </label>
                    );
                })}
            </div>
        </>
    );
};

export default MealTypeFilter;