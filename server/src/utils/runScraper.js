const axios = require('axios');
const cheerio = require('cheerio');
const mongoose = require('mongoose');
const Book = require('../models/Book');

const scrapeBooks = async () => {
    const books = [];
    let page = 1;

    while (true) {
        const { data } = await axios.get(`http://books.toscrape.com/catalogue/page-${page}.html`);
        const $ = cheerio.load(data);

        const bookElements = $('.product_pod');
        if (bookElements.length === 0) break;

        bookElements.each((index, element) => {
            const title = $(element).find('h3 a').attr('title');
            const price = $(element).find('.price_color').text();
            const availability = $(element).find('.instock.availability').text().trim();
            const rating = $(element).find('p.star-rating').attr('class').split(' ')[1];
            const detailUrl = `http://books.toscrape.com/catalogue${$(element).find('h3 a').attr('href')}`;
            const thumbnail = `http://books.toscrape.com/${$(element).find('img').attr('src').replace('../', '')}`;

            books.push({ title, price, availability, rating, detailUrl, thumbnail });
        });

        page++;
    }

    return books;
};

const saveBooksToDB = async (books) => {
    await Book.deleteMany({});
    await Book.insertMany(books);
};

const runScraper = async () => {
    try {
        const books = await scrapeBooks();
        await saveBooksToDB(books);
        console.log('Books scraped and saved to database successfully.');
    } catch (error) {
        console.error('Error running the scraper:', error);
    }
};

module.exports = runScraper;