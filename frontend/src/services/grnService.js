import axios from '../utils/axiosConfig';

const API_URL = '/grn';

const getGRNs = async (token) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.get(API_URL, config);
    return response.data;
};

const getGRN = async (id, token) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.get(`${API_URL}/${id}`, config);
    return response.data;
};

const createGRN = async (grnData, token) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` },
    };
    const response = await axios.post(API_URL, grnData, config);
    return response.data;
};

const grnService = {
    getGRNs,
    getGRN,
    createGRN,
};

export default grnService;
