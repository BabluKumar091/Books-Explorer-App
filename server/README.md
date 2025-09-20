# README for the Server

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local or MongoDB Atlas account)

### Installation
1. Navigate to the server directory:
   ```
   cd server
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` provided:
   ```
   cp .env.example .env
   ```
   Update the environment variables with your MongoDB connection string.

### Running the Server
To start the server, run:
```
npm start
```
The server will be running on `http://localhost:5000`.

### API Endpoints
- **GET /api/books**: Fetch all books with pagination, filtering by rating, price range, in-stock status, and search by title.
- **GET /api/books/:id**: Fetch a single book by its ID.
- **POST /api/refresh**: Refresh the database by running the scraper script.

## Deployment Instructions

### MongoDB Atlas
1. Create a MongoDB Atlas account and set up a new cluster.
2. Obtain the connection string and update your `.env` file.

### Deploying the Backend
1. Use Render to deploy the backend:
   - Create a new web service on Render.
   - Connect your GitHub repository containing the server code.
   - Set the build command to `npm install` and the start command to `npm start`.

### Deploying the Frontend
1. Use Netlify to deploy the frontend:
   - Create a new site from Git on Netlify.
   - Connect your GitHub repository containing the client code.
   - Set the build command to `npm run build` and the publish directory to `client/build`.

## Additional Notes
- Ensure that the MongoDB service is running and accessible before starting the server.
- For any issues, refer to the logs provided by Render or Netlify for troubleshooting.