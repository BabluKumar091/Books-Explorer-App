import React from 'react';

const Filters = ({ filters, setFilters }) => {
    const handleRatingChange = (e) => {
        setFilters({ ...filters, rating: e.target.value });
    };

    const handlePriceChange = (e) => {
        setFilters({ ...filters, priceRange: e.target.value });
    };

    const handleInStockChange = (e) => {
        setFilters({ ...filters, inStock: e.target.checked });
    };

    return (
        <div className="filters">
            <h3>Filters</h3>
            <div>
                <label>Rating:</label>
                <select value={filters.rating} onChange={handleRatingChange}>
                    <option value="">All</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars & Up</option>
                    <option value="3">3 Stars & Up</option>
                    <option value="2">2 Stars & Up</option>
                    <option value="1">1 Star & Up</option>
                </select>
            </div>
            <div>
                <label>Price Range:</label>
                <input
                    type="text"
                    value={filters.priceRange}
                    onChange={handlePriceChange}
                    placeholder="e.g. 10-20"
                />
            </div>
            <div>
                <label>
                    <input
                        type="checkbox"
                        checked={filters.inStock}
                        onChange={handleInStockChange}
                    />
                    In Stock
                </label>
            </div>
        </div>
    );
};

export default Filters;