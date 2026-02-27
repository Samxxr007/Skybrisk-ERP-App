import axios from '../utils/axiosConfig';

const API_URL = '/invoices';

const getInvoices = async (token) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.get(API_URL, config);
    return response.data;
};

const getInvoice = async (id, token) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.get(`${API_URL}/${id}`, config);
    return response.data;
};

const createInvoice = async (invoiceData, token) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.post(API_URL, invoiceData, config);
    return response.data;
};

const updateInvoice = async (id, invoiceData, token) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.put(`${API_URL}/${id}`, invoiceData, config);
    return response.data;
};

const invoiceService = {
    getInvoices,
    getInvoice,
    createInvoice,
    updateInvoice,
};

export default invoiceService;
