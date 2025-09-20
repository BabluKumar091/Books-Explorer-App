const mongoose = require('mongoose');

const DEFAULT_MONGO = 'mongodb://127.0.0.1:27017/book_explorer';

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || DEFAULT_MONGO;
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected to', uri);
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

module.exports = connectDB;