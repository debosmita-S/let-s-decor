import { create } from 'zustand';
import axios from 'axios';

const API_URL = '/api/products';

export const useProductStore = create((set) => ({
    products: [],
    productDetails: null,
    loading: false,
    error: null,

    fetchProducts: async (params = {}) => {
        set({ loading: true, error: null });
        try {
            const { data } = await axios.get(API_URL, { params });
            set({ products: data, loading: false });
        } catch (error) {
            set({
                error: error.response && error.response.data.message ? error.response.data.message : error.message,
                loading: false
            });
        }
    },

    fetchProductDetails: async (id) => {
        set({ loading: true, error: null, productDetails: null });
        try {
            const { data } = await axios.get(`${API_URL}/${id}`);
            set({ productDetails: data, loading: false });
        } catch (error) {
            set({
                error: error.response && error.response.data.message ? error.response.data.message : error.message,
                loading: false
            });
        }
    },
}));
