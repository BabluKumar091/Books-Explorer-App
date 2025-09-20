const express = require('express');
const booksRoutes = require('./routes/books');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/books', booksRoutes);

module.exports = app;

module.exports = app;