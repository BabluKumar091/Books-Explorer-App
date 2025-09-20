import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';

const Home = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [filters, setFilters] = useState({ rating: '', priceRange: [0, 100], inStock: false });
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`/api/books?page=${currentPage}&rating=${filters.rating}&minPrice=${filters.priceRange[0]}&maxPrice=${filters.priceRange[1]}&inStock=${filters.inStock}&search=${searchTerm}`);
                setBooks(response.data.books);
                setTotalPages(response.data.totalPages);
            } catch (error) {
                console.error('Error fetching books:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, [currentPage, filters, searchTerm]);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setCurrentPage(1); // Reset to first page on filter change
    };

    const handleSearchChange = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on search change
    };

    return (
        <div>
            <h1>Book List</h1>
            <SearchBar onSearchChange={handleSearchChange} />
            <Filters filters={filters} onFilterChange={handleFilterChange} />
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="book-grid">
                    {books.map(book => (
                        <BookCard key={book._id} book={book} />
                    ))}
                </div>
            )}
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
    );
};

export default Home;