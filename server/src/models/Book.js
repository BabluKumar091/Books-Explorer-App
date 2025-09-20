const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    availability: {
        type: String,
        required: true
    },
    rating: {
        type: String,
        required: true
    },
    detailUrl: {
        type: String,
        required: true
    },
    thumbnail: {
        type: String,
        required: true
    }
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;