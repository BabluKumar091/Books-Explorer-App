const axios = require('axios');
const cheerio = require('cheerio');

const fetchHTML = async (url) => {
    try {
        const { data } = await axios.get(url);
        return data;
    } catch (error) {
        console.error(`Error fetching ${url}:`, error);
        throw error;
    }
};

const extractBookData = (html) => {
    const $ = cheerio.load(html);
    const books = [];

    $('.product_pod').each((index, element) => {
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

    return books;
};

const getTotalPages = (html) => {
    const $ = cheerio.load(html);
    const totalBooks = $('.form-horizontal strong').text();
    return Math.ceil(totalBooks / 20); // Assuming 20 books per page
};

module.exports = {
    fetchHTML,
    extractBookData,
    getTotalPages
};