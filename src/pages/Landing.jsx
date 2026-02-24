import React, { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext'
import ProductCard from '../components/ProductCard';
import backgroundImage from '../assets/meat-sage-with-mushrooms-potatoes-vegetables-top-view.jpg';
import SearchBox from '../components/SearchBox';
import MealTypeFilter from '../components/MealTypeFilter';
import CuisineFilter from '../components/CuisineFilter';
import PriceFilter from '../components/PriceFilter';
import Pagination from '../components/Pagination';
import Sort from '../components/Sort';

const Landing = () => {
    const { initialProducts } = useContext(CartContext);

    const [searchVal, setSearchVal] = useState('');

    const [selectedMealTypes, setSelectedMealTypes] = useState(new Set());

    // Set empty {}
    const [selectedCuisines, setSelectedCuisines] = useState(new Set());

    const [selectedPrice, setSelectedPrice] = useState([0, 100]);

    const [priceRange, setPriceRange] = useState([0, 100]);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 14;

    const [sortBy, setSortBy] = useState('relevance');

    // console.log(selectedMealTypes, selectedCuisines, initialProducts);

    const filterProducts = initialProducts.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchVal.toLowerCase());
        const matchesMealTypes = selectedMealTypes.size === 0 || product.mealType.some(type => selectedMealTypes.has(type));

        // If selectedCuisines is empty: SHOW ALL (size === 0)
        // If selectedCuisines has values: ONLY SHOW matching products
        const matchesCuisines = selectedCuisines.size === 0 || selectedCuisines.has(product.cuisine);

        const matchesPrice = product.price >= selectedPrice[0] &&
            product.price <= selectedPrice[1];

        return matchesSearch && matchesMealTypes && matchesCuisines && matchesPrice;
    });

    const sortedProducts = [...filterProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-low-high':
                return a.price - b.price;
            case 'price-high-low':
                return b.price - a.price;
            case 'rating-high-low':
                return (b.rating || 0) - (a.rating || 0);
            case 'name-a-z':
                return a.name.localeCompare(b.name);
            default:
                return 0;
        }
    });

    const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentProducts = sortedProducts.slice(startIndex, endIndex);

    const handlePageChange = (pageNum) => {
        setCurrentPage(pageNum);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [searchVal, selectedMealTypes, selectedCuisines, selectedPrice, sortBy]);

    const handlePriceRangeReady = (min, max) => {
        setPriceRange([min, max]);
    };

    const handleClearAllFilters = () => {
        setSearchVal('');
        setSelectedMealTypes(new Set());
        setSelectedCuisines(new Set());
        setSelectedPrice([priceRange[0], priceRange[1]]);
        setCurrentPage(1);
        setSortBy('relevance');
    };

    return <>
        <div className='min-h-screen py-10 bg-cover bg-center bg-no-repeat relative' style={{ backgroundImage: `url(${backgroundImage})` }}>
            <div className='absolute inset-0 bg-black/70'></div>
            <div className='container mx-auto px-3 sm:px-4 lg:px-8 relative z-1'>
                <SearchBox searchVal={searchVal} setSearchVal={setSearchVal} />
                <Sort sortBy={sortBy} setSortBy={setSortBy} />
                <div className='flex mt-10'>
                    <div className='w-[25%] pr-3'>
                        <div className='p-8 backdrop-filter backdrop-blur-[26.368392944335938px] border-[0.66px] border-[#ffffff30] rounded-2xl overflow-hidden'>
                            <div className='flex justify-between items-start'>
                                <h2 className='font-semibold text-[20px] leading-[25px] text-white mb-5'>Meal Type:</h2>
                                <button className='cursor-pointer text-[18px] leading-[25px] text-white underline' onClick={handleClearAllFilters}>Clear All</button>
                            </div>
                            <MealTypeFilter selectedMealTypes={selectedMealTypes} setSelectedMealTypes={setSelectedMealTypes} />
                            <h2 className='font-semibold text-[20px] leading-[25px] text-white mt-6 mb-5'>Cuisines:</h2>
                            <CuisineFilter selectedCuisines={selectedCuisines} setSelectedCuisines={setSelectedCuisines} />
                            <h2 className='font-semibold text-[20px] leading-[25px] text-white mt-6 mb-5'>Price Range:</h2>
                            <PriceFilter selectedPrice={selectedPrice} setSelectedPrice={setSelectedPrice} handlePriceRangeReady={handlePriceRangeReady} />
                        </div>
                    </div>
                    <div className='w-[75%] pl-3 relative z-10'>
                        <div className='grid grid-cols-2 gap-6'>
                            {currentProducts.length > 0 ? (
                                currentProducts.map(item => (
                                    <ProductCard key={item.id} item={item} />
                                ))
                            ) : (
                                <div className='col-span-2 text-center text-white py-10'>
                                    No products found. Try adjusting your filters.
                                </div>
                            )}
                        </div>
                        {sortedProducts.length > 0 && (
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default Landing