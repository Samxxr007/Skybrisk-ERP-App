import axios from 'axios';

// Get the base API URL based on environment
// In development, Vite proxy handles '/api'
// In production (Vercel), it points directly to the Render URL
const baseURL = import.meta.env.PROD
    ? 'https://skybrisk-erp-app.onrender.com/api'
    : '/api';

const axiosInstance = axios.create({
    baseURL,
});

export default axiosInstance;
