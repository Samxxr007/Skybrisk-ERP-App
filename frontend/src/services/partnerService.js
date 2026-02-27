import axios from '../utils/axiosConfig';

const API_URL = '/partners';

// Get all partners (can filter by type)
const getPartners = async (type, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        params: type ? { type } : {},
    };
    const response = await axios.get(API_URL, config);
    return response.data;
};

// Create new partner
const createPartner = async (partnerData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.post(API_URL, partnerData, config);
    return response.data;
};

// Update partner
const updatePartner = async (id, partnerData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.put(`${API_URL}/${id}`, partnerData, config);
    return response.data;
};

// Delete partner
const deletePartner = async (id, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.delete(`${API_URL}/${id}`, config);
    return response.data;
};

const partnerService = {
    getPartners,
    createPartner,
    updatePartner,
    deletePartner,
};

export default partnerService;
