# Books Scraper App

## Overview
This project is a full-stack application that scrapes book data from [Books to Scrape](https://books.toscrape.com/), stores it in a MongoDB database, and provides a React frontend to display the data. 

## Project Structure
The project is divided into three main parts:
- **Scraper**: Responsible for scraping book data.
- **Server**: An Express server that handles API requests and interacts with the database.
- **Client**: A React application that fetches and displays the book data.

## Setup Instructions

### Scraper
1. Navigate to the `scraper` directory:
   ```
   cd scraper
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file based on the `.env.example` file and add your MongoDB connection string.
4. Run the scraper:
   ```
   node src/scrape.js
   ```

### Backend
1. Navigate to the `server` directory:
   ```
   cd server
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file based on the `.env.example` file and add your MongoDB connection string.
4. Start the server:
   ```
   npm start
   ```

### Frontend
1. Navigate to the `client` directory:
   ```
   cd client
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the React application:
   ```
   npm start
   ```

## API Endpoints
- **GET /api/books**: Fetches a list of books with pagination and filtering options.
- **GET /api/books/:id**: Fetches details of a specific book by ID.
- **POST /api/refresh**: Triggers the scraper to update the database with the latest book data.

## Deployment Instructions

### MongoDB Atlas
1. Create a MongoDB Atlas account and set up a new cluster.
2. Obtain the connection string and update the `.env` files in both the scraper and server directories.

### Backend (Render)
1. Create a new web service on Render.
2. Connect it to the `server` directory of your project.
3. Set environment variables for MongoDB connection.

### Frontend (Netlify)
1. Create a new site on Netlify.
2. Connect it to the `client` directory of your project.
3. Set environment variables if needed.

## Additional Notes
- Ensure that your MongoDB Atlas cluster allows connections from your server's IP address.
- You can automate the database refresh process using the `scripts/refresh-all.sh` script.