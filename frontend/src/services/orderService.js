import axios from '../utils/axiosConfig';

const API_URL = '/orders';

// Get all orders (can filter by type/status)
const getOrders = async (params, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        params,
    };
    const response = await axios.get(API_URL, config);
    return response.data;
};

// Get single order
const getOrder = async (id, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.get(`${API_URL}/${id}`, config);
    return response.data;
};

// Create new order
const createOrder = async (orderData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.post(API_URL, orderData, config);
    return response.data;
};

// Update order status
const updateOrderStatus = async (id, status, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.put(`${API_URL}/${id}/status`, { status }, config);
    return response.data;
};

// Update order
const updateOrder = async (id, orderData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.put(`${API_URL}/${id}`, orderData, config);
    return response.data;
};

// Delete order
const deleteOrder = async (id, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.delete(`${API_URL}/${id}`, config);
    return response.data;
};

const orderService = {
    getOrders,
    getOrder,
    createOrder,
    updateOrderStatus,
    updateOrder,
    deleteOrder,
};

export default orderService;
