# Books Scraper

This README provides instructions for setting up and running the scraper for the Books Scraper App.

## Prerequisites

- Node.js (version 14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm (Node Package Manager)

## Setup

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd books-scraper-app/scraper
   ```

2. **Install dependencies:**

   Run the following command to install the required npm packages:

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Copy the `.env.example` file to `.env` and update the MongoDB connection string:

   ```bash
   cp .env.example .env
   ```

   Update the following variables in the `.env` file:

   ```
   MONGODB_URI=<your_mongodb_connection_string>
   ```

## Running the Scraper

To run the scraper and populate the database with book data, execute the following command:

```bash
node src/scrape.js
```

This script will scrape all pages from [Books to Scrape](https://books.toscrape.com/) and save the extracted data into your MongoDB database.

## Refreshing the Data

To refresh the data in the database, you can run the scraper again using the same command. The script is designed to replace old data with the new data scraped from the website.

## Usage

The scraper extracts the following information for each book:

- Title
- Price
- Availability
- Rating
- Detail URL
- Thumbnail

This data is stored in the MongoDB database according to the defined schema.

## Troubleshooting

If you encounter any issues, ensure that:

- Your MongoDB server is running and accessible.
- The connection string in the `.env` file is correct.
- All dependencies are installed properly.

## License

This project is licensed under the MIT License.