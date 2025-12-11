import { StyleSheet, Text, View, TextInput, Button, Platform, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CommonHeader from '../../components/CommonHeader/CommonHeader'
import { screenHeight, screenWidth } from '../../utils/context'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
// import DateTimePicker from '@react-native-community/datetimepicker';


const Report = () => {
    const [date, setDate] = useState(new Date());
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);

    const onChangeStart = (event, selectedDate) => {
        setShowStartPicker(false);
        if (selectedDate) {
            setStartDate(selectedDate);
        }

    };
    const onChangeEnd = (event, selectedDate) => {
        setShowEndPicker(false);
        if (selectedDate) {
            setEndDate(selectedDate);
        }

    };
    return (
        <SafeAreaView edges={['top']} style={{ flex: 1 }}>
            <CommonHeader title={"Report"} />
            <View style={styles.container}>
                <View style={styles.heroSection}>
                    <View style={styles.form}>
                        <View style={styles.formInput}>

                            {/* Start Date Input */}
                            <View style={styles.startDate}>
                                <Button onPress={() => setShowStartPicker(true)} title="Start Date" style={styles.btn} />
                                <Text style={styles.text}>{startDate.toDateString()}</Text>
                                {/* {showStartPicker && (
                                    <DateTimePicker
                                        value={startDate}
                                        mode="date"
                                        display="calendar" // Android native calendar picker
                                        onChange={onChangeStart}

                                    />
                                )} */}
                            </View>
                            {/* End Date Input */}
                            <View style={styles.startDate}>
                                <Button onPress={() => setShowEndPicker(true)} title="End Date" style={styles.btn} />
                                <Text style={styles.text}>{endDate.toDateString()}</Text>
                                {/* {showEndPicker && (
                                    <DateTimePicker
                                        value={endDate}
                                        mode="date"
                                        display="calendar" // Android native calendar picker
                                        onChange={onChangeEnd}
                                    />
                                )} */}
                            </View>
                        </View>
                        <View>
                            <TouchableOpacity style={styles.searchBtn}>
                                <Text style={styles.btnText}>Search</Text>
                            </TouchableOpacity>
                        </View>



                    </View>
                </View>
            </View>
        </SafeAreaView>

    )
}

export default Report

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: RFValue(5)
    },
    // heroSection: {
    //     width: screenWidth * 90,
    //     // borderWidth: 1,
    //     borderBottomRightRadius: screenWidth * 15,
    //     borderBottomLeftRadius: screenWidth * 15,
    //     // borderColor: 'red',
    //     height: screenHeight * 20,
    //     justifyContent: 'center',
    //     backgroundColor: '#e4dcdcff',
    //     backfaceVisibility: 'visible',
    //     boxShadow: '5'
    // },
    heroSection: {
        width: screenWidth * 0.9,
        height: screenHeight * 0.2,
        justifyContent: 'center',
        borderBottomRightRadius: screenWidth * 0.15,
        borderBottomLeftRadius: screenWidth * 0.15,

        // glass look
        backgroundColor: 'rgba(255,255,255,0.2)',  // transparent white
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6, // Android shadow
    },
    form: {
        width: screenWidth * 80,
        borderWidth: 1,
        alignSelf: 'center',
        borderColor: 'white',
        height: screenHeight * 10,
    },
    formInput: {
        flexDirection: 'row',
        justifyContent: 'space-between'

    },
    searchBtn: {
        width: screenWidth * 30,
        height: screenHeight * 3,
        backgroundColor: '#000000ff',
        borderRadius: RFValue(10),
        alignSelf: 'center'
    },
    btnText: {
        color: 'white',
        fontSize: RFValue(13),
        fontWeight: 500,
        textAlign: 'center'
    },
    startDate: {
        width: screenWidth * 35,
        gap: RFValue(5)
    },
    btn: {
        fontSize: '2px',
        borderWidth: 2,
        backgroundColor: 'red'
    },
    text: {
        color: 'white',
        textAlign: 'center',
        fontWeight: 500,
        textTransform: 'uppercase',
    },
    // textInputBox: {
    //     borderColor: 'white',
    //     borderWidth: 1,
    //     height: screenHeight * 3,
    //     borderRadius: RFValue(2),
    //     fontSize: RFValue(15),
    // }
})