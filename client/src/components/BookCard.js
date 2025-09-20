import React from 'react';

const BookCard = ({ book }) => {
    return (
        <div className="book-card">
            <img src={book.thumbnail} alt={book.title} />
            <h3>{book.title}</h3>
            <p>Price: {book.price}</p>
            <p>Availability: {book.availability}</p>
            <p>Rating: {book.rating}</p>
            <a href={book.detailUrl}>View Details</a>
        </div>
    );
};

export default BookCard;