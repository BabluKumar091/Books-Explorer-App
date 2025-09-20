const axios = require('axios');
const Book = require('../models/Book');

const GOOGLE_API_KEY = process.env.GOOGLE_BOOKS_API_KEY || 'AIzaSyA4lSzs-9FmAFlUPjX9Ao7vaQu9ZMy9Bsw';

// helper: fetch from Google Books API in paged batches (maxResults per request is 40)
async function fetchFromGoogleBooks(q = 'books', maxTotal = 200) {
    const results = [];
    let startIndex = 0;
    const pageSize = 40; // Google Books API max per request

    while (results.length < maxTotal) {
        const maxResults = Math.min(pageSize, maxTotal - results.length);
        const resp = await axios.get('https://www.googleapis.com/books/v1/volumes', {
            params: {
                q,
                key: GOOGLE_API_KEY,
                startIndex,
                maxResults,
            },
            timeout: 15000,
        });

        const data = resp.data;
        if (!data || !data.items || data.items.length === 0) break;

        for (const item of data.items) {
            const vi = item.volumeInfo || {};
            const si = item.saleInfo || {};
            const listPrice = si.listPrice || si.retailPrice || {};
            const thumbnail = vi.imageLinks && (vi.imageLinks.thumbnail || vi.imageLinks.smallThumbnail);

            results.push({
                title: vi.title || 'No title',
                price: typeof listPrice.amount === 'number' ? listPrice.amount : null,
                availability: si.saleability === 'FOR_SALE' ? 'In stock' : (si.saleability || 'Not for sale'),
                rating: typeof vi.averageRating === 'number' ? vi.averageRating : null,
                detailUrl: vi.infoLink || (item.selfLink || null),
                thumbnail: thumbnail || null,
                // keep original id to avoid duplicates if needed
                externalId: item.id,
            });
        }

        startIndex += data.items.length;
        if (data.totalItems && startIndex >= data.totalItems) break;
    }

    return results;
}

// Fetch all books with pagination and filtering
exports.getBooks = async (req, res) => {
    try {
        const { page = 1, limit = 10, rating, priceMin, priceMax, inStock, search, external } = req.query;

        // if external=true, fetch live from Google Books API (does not modify DB)
        if (external === 'true') {
            const q = search ? search : 'books';
            const fetched = await fetchFromGoogleBooks(q, 200);
            // apply simple filters/pagination in-memory
            let filtered = fetched;
            if (rating) filtered = filtered.filter(b => b.rating !== null && b.rating >= Number(rating));
            if (priceMin) filtered = filtered.filter(b => b.price !== null && b.price >= Number(priceMin));
            if (priceMax) filtered = filtered.filter(b => b.price !== null && b.price <= Number(priceMax));
            if (inStock === 'true') filtered = filtered.filter(b => /In stock/i.test(b.availability));

            const p = Number(page);
            const l = Number(limit);
            const start = (p - 1) * l;
            const paged = filtered.slice(start, start + l);

            return res.json({
                books: paged,
                totalPages: Math.ceil(filtered.length / l),
                currentPage: p,
                source: 'google',
            });
        }

        // DB-backed behavior (existing)
        const query = {};
        if (rating) {
            query.rating = { $gte: Number(rating) };
        }
        if (priceMin || priceMax) {
            query.price = {};
            if (priceMin) query.price.$gte = Number(priceMin);
            if (priceMax) query.price.$lte = Number(priceMax);
        }
        if (inStock === 'true') {
            query.availability = { $regex: /in stock/i };
        }
        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }

        const p = Number(page);
        const l = Number(limit);

        const books = await Book.find(query)
            .limit(l)
            .skip((p - 1) * l)
            .exec();
        const count = await Book.countDocuments(query);

        res.json({
            books,
            totalPages: Math.ceil(count / l),
            currentPage: p,
            source: 'db',
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Fetch a single book by ID
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Refresh the database by calling the scraper (now uses Google Books API)
exports.refreshBooks = async (req, res) => {
    try {
        // optional request body: { query: 'search term', maxTotal: 200 }
        const q = (req.body && req.body.query) ? req.body.query : 'books';
        const maxTotal = (req.body && Number(req.body.maxTotal)) ? Number(req.body.maxTotal) : 200;

        const fetched = await fetchFromGoogleBooks(q, maxTotal);

        // replace old data
        await Book.deleteMany({});
        // remove externalId if not part of schema; keep only fields defined in model
        const docs = fetched.map(b => ({
            title: b.title,
            price: b.price,
            availability: b.availability,
            rating: b.rating,
            detailUrl: b.detailUrl,
            thumbnail: b.thumbnail,
        }));

        if (docs.length) {
            await Book.insertMany(docs);
        }

        res.status(200).json({ message: 'Database refreshed successfully', imported: docs.length });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};