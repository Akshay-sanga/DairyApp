import { View, Text, StyleSheet, Image, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CommonHeader from '../../components/CommonHeader/CommonHeader'
import { create } from 'react-native/types_generated/Libraries/ReactNative/ReactFabricPublicInstance/ReactNativeAttributePayload'
import { RFValue } from 'react-native-responsive-fontsize'
import { screenHeight, screenWidth } from '../../utils/context'
import useCashEntryStore from '../../Zustand/stores/cashEntryStore'
const CashEntries = () => {
    const { cashEntries, loading, error, fetchCashEntries } = useCashEntryStore();

    useEffect(() => {
        fetchCashEntries();
    }, []);

    console.log('cash entries', cashEntries)


    const tableHeader = [
        "Sr", "Date", "Amount", "Mode", "Note"
    ]


    const TableRow = ({ item, index }) => (
        <View style={styles.tableCollection}>
            <Text style={styles.collectedData}>{index + 1}</Text>
            <Text style={styles.collectedData}>{item.date}</Text>
            <Text style={styles.collectedData2}>{item.amount}</Text>
            <Text style={styles.collectedData} >{item.credit_debit_mode === 'given' ? 'Given' : 'Received'}</Text>
            <Text style={styles.collectedData}>{item.note}</Text>
            {/* <Text style={styles.collectedData}>{item.total}</Text>
            <Text style={styles.collectedData}>{item.transaction_type === 'borrow' ? 'Borrow' : 'Cash'}</Text> */}
        </View>
    );
    return (
        <SafeAreaView edges={['top']} style={{ flex: 1 }} >

            <CommonHeader title={"Cash Records"} />
            <View style={styles.container}>
                <View style={styles.banner}>
                    <Image
                        source={require('../../image/Banner/dairy-products.jpg')}
                        style={styles.bannerImg}
                    />
                </View>

                <View style={styles.productList}>
                    <Text style={styles.title}>
                        All Cash Entries
                    </Text>
                    <View style={styles.Table}>
                        <View style={styles.TableHeader}>
                            {
                                tableHeader?.map((item, index) => (

                                    <Text key={index} style={styles.col1}>{item}</Text>
                                )
                                )
                            }
                        </View>
                        <View style={styles.TableData}>
                            {
                                loading && (cashEntries.length === 0) ? (
                                    <View>Loading...</View>
                                ) : (
                                    <FlatList
                                        data={cashEntries || []}
                                        keyExtractor={(item, idx) => `${item.id}-${idx}`}
                                        renderItem={({ item, index }) => <TableRow item={item} index={index} />}
                                    />
                                )
                            }
                        </View>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}

export default CashEntries

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: screenHeight * 3,
        paddingVertical: screenHeight * 2
    },
    banner: {
        width: screenWidth * 95,
        height: screenHeight * 20,
        borderRadius: RFValue(5),
        alignSelf: 'center'
    },
    bannerImg: {
        borderRadius: RFValue(5),
        width: '100%',
        height: '100%'
    },
    productList: {
        width: screenWidth * 95,
        height: screenHeight * 65,
        paddingVertical: screenHeight * 1,
        // borderWidth: 1,
        alignSelf: 'center'
    },
    title: {
        textAlign: 'center',
        fontSize: RFValue(14),
        fontWeight: 500,
        paddingVertical: screenHeight * 0.5,
        // borderWidth: 1,
        backgroundColor: "#25424ccf",
        color: 'white',
        paddingVertical: screenWidth * 2,
        marginBottom: screenWidth * 2
    },
    Table: {
        flex: 1,
        width: "100%",
        height: "100%",
        // backgroundColor: '#23edff46',
        borderRadius: screenWidth * 5,
    },
    TableHeader: {
        height: screenHeight * 5,
        backgroundColor: '#1F2937',
        flexDirection: 'row',
        paddingVertical: screenWidth * 2,
        borderTopLeftRadius: screenWidth * 3,
        borderTopRightRadius: screenWidth * 3,
    },
    col1: {
        flex: 1,
        color: 'white',
        width: "auto",
        // borderWidth: 2,
        // borderColor: "black",
        height: "100%",
        paddingVertical: RFValue(5),
        // paddingHorizontal: RFValue(5),
        textAlign: 'center',
        fontSize: RFValue(11),

    },
    TableData: {
        flex: 1,
        // borderWidth: 1,
        height: 'auto'
    },
    tableCollection: {
        flexDirection: 'row',
        borderWidth: 0.3,
        borderColor: '#777',
        borderBottomLeftRadius: screenWidth * 2,
        borderBottomRightRadius: screenWidth * 2,
        marginVertical: screenWidth * 1,
        backgroundColor: '#B7D5D9'
    },
    collectedData: {
        flex: 1,
        width: "auto",
        height: "100%",
        fontWeight: 500,
        paddingVertical: RFValue(5),
        paddingHorizontal: RFValue(5),
        textAlign: 'center',
        color: 'black',
        fontSize: RFValue(8),

    },
    collectedData2: {
        flex: 1,
        width: "auto",
        height: "100%",
        fontWeight: 600,
        paddingVertical: RFValue(5),
        paddingHorizontal: RFValue(5),
        textAlign: 'center',
        color: '#0a6df7ff',
        fontSize: RFValue(8),

    },

})