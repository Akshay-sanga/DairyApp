import { View, Text, StatusBar, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AntDesign from '@react-native-vector-icons/ant-design'
import Ionicons from '@react-native-vector-icons/ionicons'
import { screenWidth } from '../../utils/context'
import { RFValue } from 'react-native-responsive-fontsize'
import { goBack } from '../../utils/NavigationUtils'
import { useStatusBar } from '../../hooks/useStatusBar'

const CommonHeader = ({ title }) => {

    useStatusBar('dark-content', true, 'transparent');
    return (
        <>
            <StatusBar
                translucent={true}
                backgroundColor="transparent"
                barStyle="dark-content"
            />
            <View style={styles.commonHeaderContainer}>

                <TouchableOpacity onPress={() => goBack()} style={{ position: 'absolute', left: screenWidth * 3, }}>

                    <Ionicons name="arrow-back-circle" size={RFValue(24)} color="#000" />
                </TouchableOpacity>
                <Text style={{
                    textAlign: 'center',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    fontSize: RFValue(14),
                    fontWeight: 500
                }}>{title}</Text>


            </View>

        </>
    )
}

export default CommonHeader

const styles = StyleSheet.create({
    commonHeaderContainer: {
        width: "100%",
        paddingHorizontal: screenWidth * 3,
        flexDirection: 'row',
        alignItems: 'center'

    }
})