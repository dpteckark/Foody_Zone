import React from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    // Handle previous button click
    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    // Handle next button click
    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    // Handle page number click
    const handlePageClick = (pageNum) => {
        onPageChange(pageNum);
    };

    // Don't show pagination if only 1 page
    if (totalPages <= 1) return null;

    return (
        <div className="flex justify-center items-center gap-2 mt-10 pb-10">
            {/* Previous Button */}
            <button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-[#ff8600] text-[#ff8600] hover:bg-[#ff8600] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
                <MdChevronLeft className="w-5 h-5" />
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                    key={pageNum}
                    onClick={() => handlePageClick(pageNum)}
                    className={`px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                        currentPage === pageNum
                            ? "bg-[#ff8600] text-white border-[#ff8600]"
                            : "border-[#ffffff30] text-white hover:bg-[#ff8600]"
                    }`}
                >
                    {pageNum}
                </button>
            ))}

            {/* Next Button */}
            <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-[#ff8600] text-[#ff8600] hover:bg-[#ff8600] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
                <MdChevronRight className="w-5 h-5" />
            </button>
        </div>
    );
};

export default Pagination;