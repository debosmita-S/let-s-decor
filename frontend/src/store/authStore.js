import { create } from 'zustand';
import axios from 'axios';

const API_URL = '/api/auth'; // In Vite, we'll proxy this or set baseURL

export const useAuthStore = create((set) => ({
    userInfo: localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null,
    loading: false,
    error: null,
    requiresOtp: false,
    emailForOtp: null,

    login: async (email, password) => {
        set({ loading: true, error: null, requiresOtp: false, emailForOtp: null });
        try {
            const { data } = await axios.post(`${API_URL}/login`, { email, password });

            if (data.requiresOtp) {
                set({ requiresOtp: true, emailForOtp: data.email, loading: false });
            } else {
                localStorage.setItem('userInfo', JSON.stringify(data));
                set({ userInfo: data, loading: false });
            }
        } catch (error) {
            set({
                error: error.response && error.response.data.message ? error.response.data.message : error.message,
                loading: false
            });
            throw error;
        }
    },

    register: async (name, email, password) => {
        set({ loading: true, error: null, requiresOtp: false, emailForOtp: null });
        try {
            const { data } = await axios.post(`${API_URL}/register`, { name, email, password });

            if (data.requiresOtp) {
                set({ requiresOtp: true, emailForOtp: data.email, loading: false });
            } else {
                localStorage.setItem('userInfo', JSON.stringify(data));
                set({ userInfo: data, loading: false });
            }
        } catch (error) {
            set({
                error: error.response && error.response.data.message ? error.response.data.message : error.message,
                loading: false
            });
            throw error;
        }
    },

    verifyOtp: async (email, otp) => {
        set({ loading: true, error: null });
        try {
            const { data } = await axios.post(`${API_URL}/verify-otp`, { email, otp });
            localStorage.setItem('userInfo', JSON.stringify(data));
            set({ userInfo: data, loading: false, requiresOtp: false, emailForOtp: null });
        } catch (error) {
            set({
                error: error.response && error.response.data.message ? error.response.data.message : error.message,
                loading: false
            });
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('userInfo');
        set({ userInfo: null, requiresOtp: false, emailForOtp: null });
    },
}));
