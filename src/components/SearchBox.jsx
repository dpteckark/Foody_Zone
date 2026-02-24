import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SearchBox = ({searchVal, setSearchVal}) => {

    return (
        <>
            <div className="backdrop-filter backdrop-blur-[26.368392944335938px] border-[0.66px] border-[#ffffff30] rounded-2xl overflow-hidden">
                <FaSearch className="w-5 h-5 text-gray-500 absolute top-[50%] left-5 -translate-y-1/2" />
                <input
                    type="text"
                    placeholder="Search your dish here..."
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    className="w-full p-4 pl-14 outline-none text-white placeholder-gray-500 text-lg font-medium"
                    aria-label="Search Products"
                />
            </div>
        </>
    );
};

export default SearchBox;
