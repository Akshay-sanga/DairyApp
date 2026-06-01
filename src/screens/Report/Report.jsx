import { StyleSheet, Text, View, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CommonHeader from '../../components/CommonHeader/CommonHeader'
import { screenHeight, screenWidth } from '../../utils/context'
import { RFValue } from 'react-native-responsive-fontsize'
import AntDesign from '@react-native-vector-icons/ant-design'
import useAdminStore from '../../Zustand/stores/adminStore'
import LinearGradient from 'react-native-linear-gradient'
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker'

// ✅ Summary Card Component
const SummaryCard = ({ label, value, icon, color, bgColor }) => (
    <View style={[styles.summaryCard, { borderLeftColor: color, borderLeftWidth: 4 }]}>
        <View style={[styles.iconCircle, { backgroundColor: bgColor || '#eff6ff' }]}>
            <AntDesign name={icon} size={18} color={color} />
        </View>
        <Text style={styles.summaryLabel}>{label}</Text>
        <Text style={styles.summaryValue}>{value}</Text>
    </View>
);

// ✅ Report Item Component
const ReportItem = ({ item }) => {
    let iconName = "filetext1";
    let iconColor = "#64748b";
    let title = "Entry";
    let amount = 0;
    let subtitle = "";

    if (item.type === 'milk') {
        iconName = "dingding";
        iconColor = "#3B82F6";
        title = `Milk (${item.shift?.charAt(0).toUpperCase()})`;
        amount = parseFloat(item.total_amount || 0);
        subtitle = `${parseFloat(item.quantity).toFixed(2)} L | FAT: ${item.fat}`;
    } else if (item.type === 'product') {
        iconName = "shoppingcart";
        iconColor = "#10B981";
        title = item.product?.name || "Product";
        amount = parseFloat(item.total || 0);
        subtitle = `${item.qty} Qty | Price: ₹${item.price}`;
    } else if (item.type === 'payment') {
        iconName = "wallet";
        iconColor = "#F59E0B";
        title = item.credit_debit_mode === 'received' ? "Payment Received" : "Payment Given";
        amount = parseFloat(item.amount || 0);
        subtitle = item.note || "Cash Entry";
    }

    return (
        <View style={styles.reportItem}>
            <View style={styles.itemHeader}>
                <View style={styles.iconBox}>
                    <View style={[styles.smallIconCircle, { backgroundColor: `${iconColor}15` }]}>
                        <AntDesign name={iconName} size={16} color={iconColor} />
                    </View>
                    <View>
                        <Text style={styles.itemTitle}>{title}</Text>
                        <Text style={styles.itemDate}>{item.date}</Text>
                    </View>
                </View>
                <View style={styles.amountBox}>
                    <Text style={[styles.itemAmount, { color: item.type === 'payment' ? '#F59E0B' : iconColor }]}>
                        ₹{amount.toFixed(2)}
                    </Text>
                    <Text style={styles.qtyText}>{subtitle}</Text>
                </View>
            </View>
        </View>
    );
};

const Report = () => {
    const fetchFilteredReport = useAdminStore((state) => state.fetchFilteredReport);
    const loading = useAdminStore((state) => state.loading);
    const dashboardUser = useAdminStore((state) => state.dashboardUser);

    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [mergedData, setMergedData] = useState([]);
    const [totals, setTotals] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

   const formatDateForAPI = (date) => {
    const d = new Date(date);
    const day = ("0" + d.getDate()).slice(-2);
    const month = ("0" + (d.getMonth() + 1)).slice(-2);
    const year = d.getFullYear();
    return `${day}-${month}-${year}`; // ✅ IMPORTANT
};

    const formatDateDisplay = (date) => {
        const d = new Date(date);
        return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const [showStart, setShowStart] = useState(false);
    const [showEnd, setShowEnd] = useState(false);

    const onChangeStart = (event, selectedDate) => {
        setShowStart(false);
        if (selectedDate) {
            setStartDate(selectedDate);
        }
    };

    const onChangeEnd = (event, selectedDate) => {
        setShowEnd(false);
        if (selectedDate) {
            setEndDate(selectedDate);
        }
    };

    const showPicker = (pickerType) => {
        console.log('📅 showPicker clicked:', pickerType);
        if (pickerType === 'start') {
            setShowStart(true);
        } else {
            setShowEnd(true);
        }
    };

    const handleSearch = async () => {
        const accountNo = dashboardUser?.account_number;
        setHasSearched(true);
        const startStr = formatDateForAPI(startDate);
        const endStr = formatDateForAPI(endDate);

        const payload = {
  term: 'date_range',
  start_date: formatDateForAPI(startDate), // e.g. 01-01-2026
  end_date: formatDateForAPI(endDate),     // e.g. 03-05-2026
  customer_account_number: String(accountNo)
};

        const result = await fetchFilteredReport(payload);
        if (result.status && result.data) {
            const data = result.data;

            const milk = (data.milk_collections || []).map(i => ({ ...i, type: 'milk' }));
            const products = (data.product_sales || []).map(i => ({ ...i, type: 'product' }));
            const payments = (data.payments || []).map(i => ({ ...i, type: 'payment' }));

            const combined = [...milk, ...products, ...payments].sort((a, b) => {
                return new Date(b.date) - new Date(a.date);
            });

            setMergedData(combined);

            setTotals({
                milk: parseFloat(data.milk_total_amount || 0),
                product: parseFloat(data.product_total_amount || 0),
                received: parseFloat(data.payment_total_amount || 0),
                net: parseFloat(data.net_milk_balance || 0)
            });
        }
    };

    return (
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            <CommonHeader title={"Customer Report"} />

            <View style={styles.container}>
                <LinearGradient colors={['#1e293b', '#334155']} style={styles.dateCard}>
                    <View style={styles.dateInputsRow}>
                        <TouchableOpacity
                            style={styles.inputGroup}
                            onPress={() => showPicker('start')}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.inputLabel}>START DATE</Text>
                            <View style={styles.inputWrapper}>
                                <AntDesign name="calendar" size={16} color="#94a3b8" />
                                <Text style={styles.dateValueText}>{formatDateDisplay(startDate)}</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.inputGroup}
                            onPress={() => showPicker('end')}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.inputLabel}>END DATE</Text>
                            <View style={styles.inputWrapper}>
                                <AntDesign name="calendar" size={16} color="#94a3b8" />
                                <Text style={styles.dateValueText}>{formatDateDisplay(endDate)}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.searchBtn} onPress={handleSearch} activeOpacity={0.8}>
                        {loading ? <ActivityIndicator color="white" size="small" /> : (
                            <>
                                <AntDesign name="search1" size={18} color="white" />
                                <Text style={styles.btnText}>Generate Report</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </LinearGradient>

                {hasSearched ? (
                    <FlatList
                        data={mergedData}
                        keyExtractor={(item, index) => index.toString()}
                        ListHeaderComponent={() => (
                            <View style={styles.summaryContainer}>
                                <SummaryCard label="Milk Amount" value={`₹${totals?.milk.toFixed(2) || '0.00'}`} icon="dingding" color="#3B82F6" />
                                <SummaryCard label="Product" value={`₹${totals?.product.toFixed(2) || '0.00'}`} icon="shoppingcart" color="#10B981" bgColor="#ECFDF5" />
                                <SummaryCard label="Net Balance" value={`₹${totals?.net.toFixed(2) || '0.00'}`} icon="wallet" color="#F59E0B" bgColor="#FFFBEB" />
                            </View>
                        )}
                        renderItem={({ item }) => <ReportItem item={item} />}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={!loading && (
                            <View style={styles.emptyState}>
                                <AntDesign name="filetext1" size={48} color="#cbd5e1" />
                                <Text style={styles.emptyText}>No records found</Text>
                            </View>
                        )}
                    />
                ) : (
                    <View style={styles.initialState}>
                        <AntDesign name="linechart" size={64} color="#e2e8f0" />
                        <Text style={styles.initialText}>Select date range to view your unified report</Text>
                    </View>
                )}
            </View>

            {/* ✅ Pickers moved to the bottom for better reliability */}
            {showStart && (
                <DateTimePicker
                    value={startDate}
                    mode="date"
                    display="spinner"
                    onChange={(event, date) => {
                        console.log('✅ Start Date Changed', event.type);
                        onChangeStart(event, date);
                    }}
                />
            )}

            {showEnd && (
                <DateTimePicker
                    value={endDate}
                    mode="date"
                    display="spinner"
                    onChange={(event, date) => {
                        console.log('✅ End Date Changed', event.type);
                        onChangeEnd(event, date);
                    }}
                />
            )}
        </SafeAreaView>
    )
}

export default Report

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f8fafc' },
    container: { flex: 1, paddingHorizontal: screenWidth * 0.04 },
    dateCard: { borderRadius: 20, padding: 20, marginTop: 15, elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
    dateInputsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    inputGroup: { width: '48%' },
    inputLabel: { color: '#94a3b8', fontSize: RFValue(10), fontWeight: '700', marginBottom: 8, letterSpacing: 1 },
    inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, paddingHorizontal: 12, height: 45, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    dateValueText: { color: 'white', fontSize: RFValue(11), marginLeft: 8 },
    searchBtn: { flexDirection: 'row', backgroundColor: '#3b82f6', height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center', gap: 10 },
    btnText: { color: 'white', fontSize: RFValue(14), fontWeight: '700' },
    summaryContainer: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20, gap: 8 },
    summaryCard: { flex: 1, backgroundColor: 'white', borderRadius: 16, padding: 10, alignItems: 'flex-start', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
    iconCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#eff6ff', justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
    summaryLabel: { fontSize: RFValue(8), color: '#64748b', fontWeight: '600' },
    summaryValue: { fontSize: RFValue(10), color: '#1e293b', fontWeight: '700', marginTop: 2 },
    listContent: { paddingBottom: 40 },
    reportItem: { backgroundColor: 'white', borderRadius: 16, padding: 16, marginBottom: 12, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 2 },
    itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    iconBox: { flexDirection: 'row', gap: 12, flex: 1 },
    smallIconCircle: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
    itemTitle: { fontSize: RFValue(12), color: '#1e293b', fontWeight: '700' },
    itemDate: { fontSize: RFValue(9), color: '#94a3b8', fontWeight: '600', marginTop: 2 },
    amountBox: { alignItems: 'flex-end' },
    itemAmount: { fontSize: RFValue(13), fontWeight: '800' },
    qtyText: { fontSize: RFValue(10), fontWeight: '700', marginTop: 2, color: '#64748b' },
    initialState: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
    initialText: { fontSize: RFValue(12), color: '#94a3b8', fontWeight: '600', marginTop: 20, textAlign: 'center', paddingHorizontal: 40 },
    emptyState: { alignItems: 'center', paddingVertical: 50 },
    emptyText: { fontSize: RFValue(12), color: '#94a3b8', marginTop: 12 }
})