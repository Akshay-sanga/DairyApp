import { create } from 'zustand'
import api from '../../utils/axiosConfig';

const productStore = create((set, get) => ({

    // states
    products: [],
    loading: false,
    error: null,


    fetchProducts: async () => {
        console.log('fetching start')
        set({ loading: true, error: null });

        const res = await api.get('customer-product-list');
        console.log('Customer Product List', res.data);
        set({ products: res.data.data, loading: false });

    }

}));

export default productStore;