const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// GET /api/books - Fetch all books with pagination and filters
router.get('/', booksController.getBooks);

// GET /api/books/:id - Fetch a single book by ID
router.get('/:id', booksController.getBookById);

// POST /api/refresh - Refresh the database by running the scraper
router.post('/refresh', booksController.refreshBooks);

module.exports = router;