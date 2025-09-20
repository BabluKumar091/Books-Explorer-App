#!/bin/bash

# Navigate to the scraper directory
cd ../scraper

# Install dependencies
npm install

# Run the scraper to refresh the database
node src/scrape.js

# Navigate back to the root directory
cd ../server

# Install server dependencies
npm install

# Start the server
npm start