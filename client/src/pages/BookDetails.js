import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const BookDetails = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBookDetails = async () => {
            try {
                const response = await axios.get(`/api/books/${id}`);
                setBook(response.data);
            } catch (err) {
                setError('Error fetching book details');
            } finally {
                setLoading(false);
            }
        };

        fetchBookDetails();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h1>{book.title}</h1>
            <img src={book.thumbnail} alt={book.title} />
            <p>Price: {book.price}</p>
            <p>Availability: {book.availability}</p>
            <p>Rating: {book.rating}</p>
            <a href={book.detailUrl} target="_blank" rel="noopener noreferrer">View Details</a>
        </div>
    );
};

export default BookDetails;