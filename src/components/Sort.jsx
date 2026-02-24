import React from "react";

const Sort = ({sortBy, setSortBy }) => {
    const sortOptions = [
        { value: "relevance", label: "Relevance" },
        { value: "price-low-high", label: "Price: Low to High" },
        { value: "price-high-low", label: "Price: High to Low" },
        { value: "name-a-z", label: "Name: A to Z" },
    ];

    return (
        <div className="max-w-60 ms-auto mt-10 flex flex-nowrap text-lg">
            <label className="block text-white font-semibold min-w-fit">Sort By:</label>
            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full transition-colors cursor-pointer text-white"
            >
                {sortOptions.map((option) => (
                    <option key={option.value} value={option.value} className="text-black">
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Sort;