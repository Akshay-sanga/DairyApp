import { View, Text, StyleSheet, Image, FlatList, ActivityIndicator, RefreshControl, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import HomeHeader from '../../components/HomeHeader/HomeHeader'
import { screenHeight, screenWidth } from '../../utils/context'
import { RFValue } from 'react-native-responsive-fontsize'
import AntDesign from '@react-native-vector-icons/ant-design'
import useStore from '../../Zustand/stores/adminStore'
import { useStatusBar } from '../../hooks/useStatusBar'

const HomeScreen = () => {
    // ✅ Get state using selectors
    const collections = useStore((state) => state.dashboardData);
    const summary = useStore((state) => state.dashboardSummary);
    const pagination = useStore((state) => state.dashboardPagination);
    const loading = useStore((state) => state.loading);
    useStatusBar('light-content', true, 'transparent');
    // ✅ Get the function
    const fetchDashboardData = useStore((state) => state.fetchDashboardData);

    const [refreshing, setRefreshing] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const flatListRef = useRef(null);

    // ✅ CORRECTED: Load dashboard data using the selector function
    const loadDashboardData = async (page) => {
        console.log('🔄 Loading page:', page);

        // Just call the function directly - no need for getState() or type checking
        const result = await fetchDashboardData(page, 10);

        if (result?.status) {
            console.log('✅ Data loaded successfully for page:', page);
        } else {
            console.log('❌ Failed to load data');
        }
    };

    // Initial load
    useEffect(() => {
        loadDashboardData(1);
    }, []);

    // Pull to refresh
    const onRefresh = async () => {
        setRefreshing(true);
        setCurrentPage(1);
        await loadDashboardData(1);
        setRefreshing(false);
    };

    // Handle page change
    const handlePageChange = async (page) => {
        if (page !== currentPage && page >= 1 && page <= totalPages) {
            console.log('📄 Changing to page:', page);
            setCurrentPage(page);
            await loadDashboardData(page);

            // Scroll to top when page changes
            setTimeout(() => {
                flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
            }, 100);
        }
    };

    // Calculate total pages
    const totalPages = pagination?.total_pages || Math.ceil((pagination?.total || 0) / 10) || 1;

    // Generate page buttons (show only 5)
    const getPageButtons = () => {
        const pages = [];
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, startPage + 4);

        // Adjust startPage if we're near the end
        if (endPage - startPage < 4) {
            startPage = Math.max(1, endPage - 4);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return pages;
    };

    const PaginationControls = () => {
        if (!pagination || totalPages <= 1) return null;

        const pageButtons = getPageButtons();

        return (
            <View style={styles.paginationContainer}>
                {/* Previous Button */}
                <TouchableOpacity
                    style={[
                        styles.paginationButton,
                        styles.navButton,
                        currentPage === 1 && styles.disabledButton
                    ]}
                    onPress={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1 || loading}
                >
                    <AntDesign
                        name="left"
                        size={14}
                        color={currentPage === 1 ? '#D1D5DB' : '#FFFFFF'}
                    />
                    <Text style={[
                        styles.navButtonText,
                        currentPage === 1 && styles.disabledText
                    ]}>
                        Prev
                    </Text>
                </TouchableOpacity>

                {/* Page Number Buttons */}
                <View style={styles.pageButtonsContainer}>
                    {pageButtons.map((page) => (
                        <TouchableOpacity
                            key={page}
                            style={[
                                styles.paginationButton,
                                styles.pageButton,
                                currentPage === page && styles.activePageButton
                            ]}
                            onPress={() => handlePageChange(page)}
                            disabled={loading}
                        >
                            <Text style={[
                                styles.pageButtonText,
                                currentPage === page && styles.activePageButtonText
                            ]}>
                                {page}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Next Button */}
                <TouchableOpacity
                    style={[
                        styles.paginationButton,
                        styles.navButton,
                        currentPage === totalPages && styles.disabledButton
                    ]}
                    onPress={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages || loading}
                >
                    <Text style={[
                        styles.navButtonText,
                        currentPage === totalPages && styles.disabledText
                    ]}>
                        Next
                    </Text>
                    <AntDesign
                        name="right"
                        size={14}
                        color={currentPage === totalPages ? '#D1D5DB' : '#FFFFFF'}
                    />
                </TouchableOpacity>
            </View>
        );
    };

    const SummaryCards = () => (
        <View style={styles.summaryContainer}>
            <View style={styles.summaryCard}>
                <AntDesign name="profile" size={28} color="#3B82F6" />
                <Text style={styles.summaryLabel}>Total Entries</Text>
                <Text style={styles.summaryValue}>{summary?.entries || 0}</Text>
            </View>

            <View style={styles.summaryCard}>
                <AntDesign name="dingding" size={28} color="#10B981" />
                <Text style={styles.summaryLabel}>Total Milk</Text>
                <Text style={styles.summaryValue}>{summary?.total_qty?.toFixed(2) || '0.00'}L</Text>
            </View>

            <View style={styles.summaryCard}>
                <AntDesign name="wallet" size={28} color="#F59E0B" />
                <Text style={styles.summaryLabel}>Total Amount</Text>
                <Text style={styles.summaryValue}>₹{summary?.total_amount?.toFixed(2) || '0.00'}</Text>
            </View>
        </View>
    );

    const BannerSection = () => (
        <View style={styles.banner}>
            <Image
                source={require('../../image/Banner/HeroBgBanner.png')}
                style={styles.bannerImage}
            />
        </View>
    );

    const TableHeader = () => (
        <View style={styles.tableHeaderWrapper}>
            <Text style={styles.tableTitle}>
                Milk <Text style={styles.tableTitleLight}>
                    Collection Records <AntDesign name='table' size={18} />
                </Text>
            </Text>
            <View style={styles.tableHeader}>
                <Text style={[styles.columnHeader, styles.col1]}>Date</Text>
                <Text style={[styles.columnHeader, styles.col2]}>Shift</Text>
                <Text style={[styles.columnHeader, styles.col3]}>Qty (L)</Text>
                <Text style={[styles.columnHeader, styles.col4]}>FAT</Text>
                <Text style={[styles.columnHeader, styles.col5]}>Total</Text>
            </View>
        </View>
    );

    const TableRow = ({ item, index }) => (
        <View style={[
            styles.tableRow,
            { backgroundColor: index % 2 === 0 ? '#F9FAFB' : '#FFFFFF' }
        ]}>
            <View style={styles.col1}>
                <Text style={styles.dateText}>{item.date}</Text>
                <Text style={styles.typeText}>{item.milk_type}</Text>
            </View>

            <View style={styles.col2}>
                <View style={[
                    styles.shiftBadge,
                    { backgroundColor: item.shift === 'morning' ? '#FEF3C7' : '#DBEAFE' }
                ]}>
                    <AntDesign
                        name={item.shift === 'morning' ? 'cloudupload' : 'cloudo'}
                        size={14}
                        color={item.shift === 'morning' ? '#F59E0B' : '#3B82F6'}
                    />
                    <Text style={[
                        styles.shiftText,
                        { color: item.shift === 'morning' ? '#F59E0B' : '#3B82F6' }
                    ]}>
                        {item.shift === 'morning' ? 'M' : 'E'}
                    </Text>
                </View>
            </View>

            <Text style={[styles.columnRowTxt, styles.col3, styles.qtyText]}>
                {parseFloat(item.quantity).toFixed(2)}
            </Text>

            <Text style={[styles.columnRowTxt, styles.col4]}>
                {parseFloat(item.fat).toFixed(1)}
            </Text>

            <Text style={[styles.columnRowTxt, styles.col5, styles.totalText]}>
                ₹{parseFloat(item.total_amount).toFixed(2)}
            </Text>
        </View>
    );

    const FooterLoader = () => {
        if (!loading) return null;
        return (
            <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color="#3B82F6" />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    };

    const EmptyState = () => (
        <View style={styles.emptyState}>
            <AntDesign name="inbox" size={64} color="#D1D5DB" />
            <Text style={styles.emptyText}>No records found</Text>
        </View>
    );

    return (
        <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
            <HomeHeader />
            <View style={styles.container}>
                {loading && (!collections || collections.length === 0) ? (
                    <View style={styles.centerLoader}>
                        <ActivityIndicator size="large" color="#3B82F6" />
                        <Text style={styles.loadingText}>Loading...</Text>
                    </View>
                ) : (
                    <FlatList
                        ref={flatListRef}
                        data={collections || []}
                        keyExtractor={(item, idx) => `${item.id}-${idx}`}
                        renderItem={({ item, index }) => <TableRow item={item} index={index} />}

                        ListHeaderComponent={
                            <>
                                <BannerSection />
                                {summary && <SummaryCards />}
                                <TableHeader />
                            </>
                        }

                        ListEmptyComponent={<EmptyState />}
                        ListFooterComponent={<FooterLoader />}

                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                                colors={['#3B82F6']}
                            />
                        }

                        contentContainerStyle={styles.flatListContent}
                        showsVerticalScrollIndicator={false}
                    />
                )}

                {/* Pagination Info & Controls */}
                {collections && collections.length > 0 && (
                    <View style={styles.paginationWrapper}>
                        <View style={styles.paginationInfo}>
                            <Text style={styles.paginationText}>
                                📄 Page {currentPage} of {totalPages}
                            </Text>
                            <Text style={styles.paginationText}>
                                Showing {collections.length} of {pagination?.total || collections.length} records
                            </Text>
                        </View>
                        <PaginationControls />
                    </View>
                )}
            </View>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: { flex: 1 },
    centerLoader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    flatListContent: { paddingBottom: screenHeight * 20 },
    banner: { width: '95%', alignSelf: 'center', height: screenHeight * 18, marginVertical: screenHeight * 1.5 },
    bannerImage: { width: '100%', height: '100%', borderRadius: screenWidth * 3 },
    summaryContainer: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: screenWidth * 3, paddingVertical: screenHeight * 1, gap: 10 },
    summaryCard: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    summaryLabel: { fontSize: RFValue(9), color: '#6B7280', marginTop: 6, fontWeight: '500' },
    summaryValue: { fontSize: RFValue(13), color: '#111827', fontWeight: 'bold', marginTop: 4 },
    tableHeaderWrapper: { width: '100%', paddingHorizontal: screenWidth * 3, paddingTop: screenHeight * 2 },
    tableTitle: { textAlign: 'center', fontWeight: '700', fontSize: RFValue(15), color: '#111827', paddingBottom: screenHeight * 1.2 },
    tableTitleLight: { fontWeight: '400', fontSize: RFValue(14), color: '#6B7280' },
    tableHeader: { flexDirection: 'row', backgroundColor: '#1F2937', paddingVertical: 14, paddingHorizontal: 12, borderTopLeftRadius: 10, borderTopRightRadius: 10 },
    tableRow: { flexDirection: 'row', paddingVertical: 14, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', marginHorizontal: screenWidth * 3, alignItems: 'center' },
    columnHeader: { color: '#F9FAFB', fontWeight: '700', fontSize: RFValue(10), textTransform: 'uppercase' },
    columnRowTxt: { fontSize: RFValue(10), color: '#374151', fontWeight: '500' },
    col1: { width: '28%' },
    col2: { width: '18%', alignItems: 'center' },
    col3: { width: '20%', textAlign: 'center' },
    col4: { width: '14%', textAlign: 'center' },
    col5: { width: '20%', textAlign: 'right' },
    dateText: { fontSize: RFValue(10), color: '#111827', fontWeight: '600' },
    typeText: { fontSize: RFValue(8), color: '#6B7280', marginTop: 2, textTransform: 'capitalize' },
    shiftBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
    shiftText: { fontSize: RFValue(9), fontWeight: '700' },
    qtyText: { color: '#10B981', fontWeight: '700' },
    totalText: { color: '#3B82F6', fontWeight: '700' },
    footerLoader: { paddingVertical: 20, alignItems: 'center' },
    loadingText: { marginTop: 8, fontSize: RFValue(11), color: '#6B7280' },
    emptyState: { paddingVertical: 60, alignItems: 'center' },
    emptyText: { fontSize: RFValue(14), color: '#374151', fontWeight: '600', marginTop: 16 },

    // Pagination Wrapper
    paginationWrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        paddingVertical: 8,
    },

    // Pagination Info
    paginationInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: screenWidth * 5,
        paddingVertical: 6,
    },
    paginationText: {
        fontSize: RFValue(9),
        color: '#6B7280',
        fontWeight: '600'
    },

    // Pagination Controls
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: screenWidth * 3,
        paddingVertical: 8,
        gap: 6,
    },

    paginationButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Navigation Buttons (Prev/Next)
    navButton: {
        backgroundColor: '#3B82F6',
        flexDirection: 'row',
        gap: 4,
        paddingHorizontal: 14,
        minWidth: 70,
    },

    navButtonText: {
        fontSize: RFValue(10),
        color: '#FFFFFF',
        fontWeight: '600',
    },

    disabledButton: {
        backgroundColor: '#E5E7EB',
    },

    disabledText: {
        color: '#9CA3AF',
    },

    // Page Number Buttons
    pageButtonsContainer: {
        flexDirection: 'row',
        gap: 6,
        flex: 1,
        justifyContent: 'center',
    },

    pageButton: {
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        minWidth: 36,
        height: 36,
    },

    activePageButton: {
        backgroundColor: '#3B82F6',
        borderColor: '#3B82F6',
    },

    pageButtonText: {
        fontSize: RFValue(10),
        color: '#374151',
        fontWeight: '600',
    },

    activePageButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
