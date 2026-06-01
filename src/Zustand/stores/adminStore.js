import { create } from 'zustand'
import api from '../../utils/axiosConfig';

const adminStore = create((set, get) => ({
    // States
    admins: [],
    adminList: [],
    selectedAdminId: null,
    loading: false,
    error: null,

    // ✅ Dashboard State Properties
    dashboardData: [],
    dashboardSummary: null,
    dashboardPagination: null,
    dashboardUser: null,

    // Actions
    fetchAdmins: async () => {
        set({ loading: true, error: null });
        try {
            const response = await api.get('all-admin');
            if (response.data.status_code === 200) {
                const admins = response.data.data;
                const adminList = admins.map(admin => ({
                    label: admin.name,
                    value: admin.id.toString(),
                    adminData: admin,
                }));
                set({ admins, adminList, loading: false });
            } else {
                set({ error: 'Failed to fetch admins', loading: false });
            }
        } catch (error) {
            set({ error: 'Failed to fetch admins', loading: false });
        }
    },

    setSelectedAdmin: (adminId) => set({ selectedAdminId: adminId }),

    getSelectedAdmin: () => {
        const { admins, selectedAdminId } = get();
        return admins.find(admin => admin.id.toString() === selectedAdminId);
    },

    registerUser: async (userData) => {
        set({ loading: true, error: null });
        try {
            const requestData = {
                name: userData.name,
                email: userData.email,
                password: userData.password,
                mobile: userData.mobile,
                account_number: userData.accountNo,
                admin_id: userData.selectedAdminId,
            };
            const response = await api.post('app-register-user', requestData);
            if (response.data.status_code === 200) {
                set({ loading: false });
                return { status: true, message: response.data.message, data: response.data.data };
            } else {
                set({ loading: false });
                return { status: false, message: response.data.message || 'Registration failed' };
            }
        } catch (error) {
            set({ loading: false, error: error.response?.data?.message || 'Failed to register' });
            return { status: false, message: 'Error' };
        }
    },

    loginUser: async (userData) => {
        set({ loading: true, error: null })
        try {
            const response = await api.post('app-login-user', userData)
            if (response.data.status_code === 200) {
                set({ loading: false })
                return { status: true, message: response.data.message, data: response.data.data }
            } else {
                set({ loading: false })
                return { status: false, message: response.data.message || 'Login failed' }
            }
        } catch (error) {
            set({ loading: false, error: 'Login failed' })
            return { status: false, message: 'Error' };
        }
    },

    fetchDashboardData: async (page = 1, perPage = 10) => {
        set({ loading: true, error: null });
        try {
            const response = await api.get('app-dashboard', {
                params: { page, per_page: perPage }
            });
            if (response.data.status_code === 200) {
                set({
                    loading: false,
                    dashboardData: response.data.data,
                    dashboardSummary: response.data.summary,
                    dashboardPagination: response.data.pagination,
                    dashboardUser: response.data.user,
                });
                return { status: true, data: response.data.data, user: response.data.user };
            } else {
                set({ loading: false, error: 'Failed' });
                return { status: false };
            }
        } catch (error) {
            set({ loading: false, error: 'Failed' });
            return { status: false };
        }
    },

    resetStore: () => set({
        admins: [], adminList: [], selectedAdminId: null,
        dashboardData: [], dashboardSummary: null,
        dashboardPagination: null, dashboardUser: null,
        loading: false, error: null
    }),

    fetchFilteredReport: async (params)=> {
        console.log('🔄 fetchFilteredReport START', { params });
        
        set({ loading: true, error: null });
        try {
           const response = await api.get('customer-report', { params });

            console.log('✅ Report API Response:', response.data);

            if (response.data.status_code === 200) {
                set({ loading: false });
                return {
                    status: true,
                    data: response.data.data,
                    summary: response.data.summary
                };
            }
            set({ loading: false });
            return { status: false, message: response.data.message };
        } catch (error) {
            console.error('❌ Report Error:', error.response?.data || error.message);
            set({ loading: false });
            return { status: false, message: 'Error fetching report' };
        }
    }
}));

export default adminStore;
