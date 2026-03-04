import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
    cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],

    addToCart: (product, qty) => {
        const cartItems = get().cartItems;
        const existItem = cartItems.find((x) => x._id === product._id);

        let newCartItems;
        if (existItem) {
            newCartItems = cartItems.map((x) =>
                x._id === existItem._id ? { ...product, qty } : x
            );
        } else {
            newCartItems = [...cartItems, { ...product, qty }];
        }

        localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        set({ cartItems: newCartItems });
    },

    removeFromCart: (id) => {
        const newCartItems = get().cartItems.filter((x) => x._id !== id);
        localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        set({ cartItems: newCartItems });
    },

    clearCart: () => {
        localStorage.removeItem('cartItems');
        set({ cartItems: [] });
    }
}));
