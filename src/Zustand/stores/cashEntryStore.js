import { create } from 'zustand'
import api from '../../utils/axiosConfig';

const cashEntryStore = create((set, get) => ({

    // states
    cashEntries: [],
    loading: false,
    error: null,


    fetchCashEntries: async () => {
        console.log('fetching start')
        set({ loading: true, error: null });

        const res = await api.get('customer-payment-record');
        console.log('Customer Cash Entries', res.data);
        set({ cashEntries: res.data.data, loading: false });

    }

}));

export default cashEntryStore;