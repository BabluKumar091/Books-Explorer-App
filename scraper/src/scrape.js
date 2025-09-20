const axios = require('axios');
const cheerio = require('cheerio');
const mongoose = require('mongoose');
const Book = require('./models/Book'); // Adjust the path as necessary

const BASE_URL = 'https://books.toscrape.com/catalogue/page-';

async function scrapeBooks() {
    let books = [];
    let page = 1;

    while (true) {
        const response = await axios.get(`${BASE_URL}${page}.html`);
        const $ = cheerio.load(response.data);

        const bookElements = $('.product_pod');

        if (bookElements.length === 0) break; // Exit if no more books

        bookElements.each((index, element) => {
            const title = $(element).find('h3 a').attr('title');
            const price = $(element).find('.price_color').text();
            const availability = $(element).find('.instock.availability').text().trim();
            const rating = $(element).find('p.star-rating').attr('class').split(' ')[1];
            const detailUrl = $(element).find('h3 a').attr('href');
            const thumbnail = $(element).find('img').attr('src');

            books.push({
                title,
                price,
                availability,
                rating,
                detailUrl: `https://books.toscrape.com/catalogue/${detailUrl}`,
                thumbnail: `https://books.toscrape.com/${thumbnail}`
            });
        });

        page++;
    }

    return books;
}

async function saveBooksToDB(books) {
    await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    await Book.deleteMany({}); // Replace old data
    await Book.insertMany(books);
    await mongoose.disconnect();
}

async function main() {
    const books = await scrapeBooks();
    await saveBooksToDB(books);
    console.log('Books scraped and saved to database successfully!');
}

main().catch(err => console.error(err));