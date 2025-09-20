import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/books';

export const fetchBooks = async (page = 1, filters = {}) => {
    try {
        const response = await axios.get(API_BASE_URL, {
            params: {
                page,
                ...filters,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching books:', error);
        throw error;
    }
};

export const fetchBookById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching book by ID:', error);
        throw error;
    }
};

export const refreshBooks = async () => {
    try {
        await axios.post(`${API_BASE_URL}/refresh`);
    } catch (error) {
        console.error('Error refreshing books:', error);
        throw error;
    }
};