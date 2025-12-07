import { create } from 'zustand'
import api from '../../utils/axiosConfig';

const adminStore = create((set, get) => ({
    // States
    admins: [],
    adminList: [],
    selectedAdminId: null,
    loading: false,
    error: null,

    // ✅ Dashboard State Properties (separate from function)
    dashboardData: [],                    // data array
    dashboardSummary: null,               // summary stats
    dashboardPagination: null,            // pagination meta
    dashboardUser: null,                  // user info

    // Actions
    fetchAdmins: async () => {
        console.log('🔄 fetchAdmins START');
        set({ loading: true, error: null });
        try {
            console.log('📡 Making API call to all-admin...');
            const response = await api.get('all-admin');
            console.log('✅ Admin Data Response:', response.data);

            if (response.data.status_code === 200) {
                const admins = response.data.data;
                console.log('📋 Admins list:', admins);

                const adminList = admins.map(admin => ({
                    label: admin.name,
                    value: admin.id.toString(),
                    adminData: admin,
                }));

                console.log('📋 Formatted adminList:', adminList);

                set({
                    admins,
                    adminList,
                    loading: false,
                });
            } else {
                console.error('❌ Unexpected response:', response.data);
                set({
                    error: 'Failed to fetch admins',
                    loading: false,
                });
            }
        } catch (error) {
            console.error('❌ Error fetching admins:', error);
            set({
                error: error.response?.data?.message || 'Failed to fetch admins',
                loading: false,
            });
        }
    },

    setSelectedAdmin: (adminId) => {
        console.log('🎯 Setting selected admin ID:', adminId);
        set({ selectedAdminId: adminId });
    },

    getSelectedAdmin: () => {
        const { admins, selectedAdminId } = get();
        return admins.find(admin => admin.id.toString() === selectedAdminId);
    },

    // User Register
    registerUser: async (userData) => {
        console.log('🔄 registerUser START', userData);
        set({ loading: true, error: null });

        try {
            console.log('📡 Making API call to app-register-user...');

            const requestData = {
                name: userData.name,
                email: userData.email,
                password: userData.password,
                mobile: userData.mobile,
                account_number: userData.accountNo,
                admin_id: userData.selectedAdminId,
            };

            console.log('📤 Request data:', requestData);

            const response = await api.post('app-register-user', requestData);
            console.log('✅ Register User Response:', response.data);

            if (response.data.status_code === 200) {
                console.log('✅ User registered successfully');
                set({ loading: false });
                return {
                    status: true,
                    message: response.data.message,
                    data: response.data.data,
                };
            } else {
                set({ loading: false });
                return {
                    status: false,
                    message: response.data.message || 'Registration failed',
                };
            }
        } catch (error) {
            console.error('❌ Error registering user:', error);
            console.error('❌ Error response:', error.response?.data);

            const errorMessage = error.response?.data?.message ||
                error.response?.data?.errors ||
                'Failed to register user';

            set({
                error: errorMessage,
                loading: false,
            });

            throw {
                message: errorMessage,
                response: error.response,
            };
        }
    },

    clearSelectedAdmin: () => {
        set({ selectedAdminId: null });
    },

    // User Login
    loginUser: async (userData) => {
        console.log('Login Start', userData)
        set({ loading: true, error: null })
        try {
            console.log('📡 Making API call to app-login-user...')
            const response = await api.post('app-login-user', userData)
            console.log('✅ Login Response Admin Store Screen:', response.data)

            if (response.data.status_code === 200) {
                console.log('✅ User logged in successfully')
                set({ loading: false })
                return {
                    status: true,
                    message: response.data.message,
                    data: response.data.data
                }
            }
            else {
                set({ loading: false })
                return {
                    status: false,
                    message: response.data.message || 'Login failed'
                }
            }

        } catch (error) {
            console.error('❌ Error registering user:', error);
            console.error('❌ Error response:', error.response?.data);

            const errorMessage = error.response?.data?.message ||
                error.response?.data?.errors ||
                'Failed to register user';

            set({
                error: errorMessage,
                loading: false,
            });

            throw {
                message: errorMessage,
                response: error.response,
            };
        }
    },

    // ✅ RENAMED: fetchDashboardData (was dashboardData)
    fetchDashboardData: async (page = 1, perPage = 10) => {
        console.log('🔄 fetchDashboardData START - Page:', page, 'PerPage:', perPage);
        set({ loading: true, error: null });
        try {
            console.log('📡 Making API call to app-dashboard...');
            const response = await api.get('app-dashboard', {
                params: {
                    page: page,
                    per_page: perPage
                }
            });
            console.log('✅ Dashboard Data Response:', response.data);

            if (response.data.status_code === 200) {
                set({
                    loading: false,
                    dashboardData: response.data.data,          // ✅ updates state array
                    dashboardSummary: response.data.summary,    // ✅ updates state
                    dashboardPagination: response.data.pagination, // ✅ updates state
                    dashboardUser: response.data.user,          // ✅ updates state
                });
                return {
                    status: true,
                    data: response.data.data,
                    summary: response.data.summary,
                    pagination: response.data.pagination,
                    user: response.data.user,
                };
            } else {
                console.error('❌ Unexpected response:', response.data);
                set({
                    error: 'Failed to fetch dashboard data',
                    loading: false,
                });
                return {
                    status: false,
                    message: 'Failed to fetch dashboard data',
                };
            }
        } catch (error) {
            console.error('❌ Error fetching dashboard data:', error);
            set({
                error: error.response?.data?.message || 'Failed to fetch dashboard data',
                loading: false,
            });
            return {
                status: false,
                message: error.response?.data?.message || 'Failed to fetch dashboard data',
            };
        }
    },

    // Reset store
    resetStore: () => {
        set({
            admins: [],
            adminList: [],
            selectedAdminId: null,
            dashboardData: [],
            dashboardSummary: null,
            dashboardPagination: null,
            dashboardUser: null,
            loading: false,
            error: null,
        });
    }
}));

export default adminStore;
