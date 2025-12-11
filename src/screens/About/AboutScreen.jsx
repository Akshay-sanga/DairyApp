import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { RFValue } from 'react-native-responsive-fontsize'
import { screenHeight, screenWidth } from '../../utils/context'
import { BlurView } from '@react-native-community/blur'
import AntDesign from '@react-native-vector-icons/ant-design'

const AboutScreen = () => {
    return (
        <ImageBackground
            source={require('../../image/Calf.jpeg')}
            style={styles.ImgBg}
            resizeMode="cover"
        >
            <View style={styles.container}>
                <BlurView
                    style={styles.card}
                    blurType="light"
                    blurAmount={10}
                    reducedTransparencyFallbackColor="white"
                />

                <View style={styles.profileSection}>
                    <ImageBackground source={require('../../image/Banner/dropMilk.jpg')} style={styles.banner} >

                        <View style={styles.iconContainer}>
                            <AntDesign name='user' size={55} color={'white'} style={styles.profileIcon} />
                        </View>
                        <View style={styles.profileContent}>

                            <Text style={styles.text}>Akshay Kumar</Text>
                            <Text style={styles.mail}>iam.akshaysanga@gmail.com</Text>
                        </View>
                        <View style={styles.smallCard}>
                            <View style={styles.card1}>
                                <Text style={styles.text3}>Mobile No.</Text>
                                <Text style={styles.text2}>+91 8360877749</Text>
                            </View>
                            <View style={styles.card1}>
                                <Text style={styles.text3}>Account No.</Text>
                                <Text style={styles.text2}>146</Text>
                            </View>
                            <View style={styles.card1}>
                                <Text style={styles.text3}>Balance</Text>
                                <Text style={styles.text2}>₹ 1460</Text>
                            </View>
                        </View>

                        <View style={styles.bottomCard}>
                            <View style={{ width: screenWidth * 85, alignSelf: 'center', height: '100%' }}>

                                <Text style={styles.desp}>
                                    यह ऐप सरस डेयरी से जुड़े ग्राहकों के दैनिक हिसाब-किताब को सरल और सुव्यवस्थित बनाने के लिए तैयार किया गया है। इसके माध्यम से ग्राहक अपने दूध के रिकॉर्ड, बिल, भुगतान की जानकारी और बाकी राशि का पूरा विवरण आसानी से देख सकते हैं। हमारा उद्देश्य डेयरी संबंधित सभी वित्तीय लेन-देन को डिजिटल और सुविधाजनक बनाना है, ताकि समय और मेहनत दोनों की बचत हो सके।

                                </Text>
                                <Text style={styles.desp}>
                                    यह ऐप सरस डेयरी के ग्राहकों के लिए विकसित किया गया एक डिजिटल समाधान है, जो दूध आपूर्ति और भुगतानों से संबंधित सभी डाटा को सुव्यवस्थित रूप में संकलित करने की सुविधा देता है। ग्राहक अपने दैनिक लेन-देन, बकाया राशि और बिल इतिहास को किसी भी समय, कहीं से भी देख सकते हैं। हमारा उद्देश्य डेयरी प्रबंधन को आधुनिक और विश्वसनीय बनाना है।


                                </Text>
                            </View>
                        </View>
                    </ImageBackground>
                </View>

            </View>

        </ImageBackground>
    )
}

export default AboutScreen

const styles = StyleSheet.create({
    ImgBg: {
        flex: 1,
    },
    container: {
        position: 'relative',
        width: screenWidth * 90,
        alignSelf: 'center',
        height: screenHeight * 80,
        // alignItems: 'center',
        // justifyContent: 'center',
        margin: 'auto',
        borderRadius: RFValue(10),
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#00000006'
    },
    card: {
        borderRadius: RFValue(10),
        width: screenWidth * 90,
        alignSelf: 'center',
        height: screenHeight * 80,
        borderColor: 'red',
        position: 'absolute',
        justifyContent: 'center',
        alignSelf: 'center',
        margin: 'auto',
        top: 0,


    },
    profileSection: {
        width: '100%',
        height: screenHeight * 10,
        backgroundColor: '#00000092',
        borderTopLeftRadius: RFValue(10),
        borderTopRightRadius: RFValue(10),
        // paddingHorizontal: RFValue(10),
        // paddingVertical: RFValue(10),
        flexDirection: 'row',
        alignItems: 'center'
    },
    banner: {
        flex: 1,
        height: screenHeight * 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    iconContainer: {
        position: 'relative',      // REQUIRED for absolute positioning
        width: screenWidth * 100,      // explicit height needed
        alignSelf: 'center',       // center container horizontally
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileIcon: {
        position: 'absolute',
        // left: 0,
        // right: 0,
        top: 10,
        bottom: 0,
        alignSelf: 'center',
        justifyContent: 'center',  // vertical center
        alignItems: 'center',      // horizontal center
        width: RFValue(60),       // fixed width needed for centering
        height: RFValue(60),      // fixed height needed for centering
        borderRadius: RFValue(50),
        borderWidth: 2,
        paddingVertical: RFValue(5),
        paddingHorizontal: RFValue(8),
        borderColor: 'white'
    },
    profileContent: {
        paddingHorizontal: RFValue(5)
    },
    text: {
        fontFamily: 'Poppins-Medium',
        fontSize: RFValue(20),
        color: '#f9f9f9ff',
        position: 'absolute',
        top: '90',
        alignSelf: 'center',
        justifyContent: 'center',  // vertical center
        alignItems: 'center',
    },
    mail: {
        alignSelf: 'center',
        justifyContent: 'center',  // vertical center
        alignItems: 'center',
        position: 'absolute',
        top: 130,
        color: 'white'
    },

    smallCard: {
        width: screenWidth * 100,
        height: screenHeight * 20,
        // borderWidth: 1,
        position: 'absolute',
        top: 220,
        flexDirection: 'row',
        justifyContent: 'center'
    },
    card1: {
        width: screenWidth * 30,
        borderLeftWidth: 1,
        height: screenHeight * 8,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
    },

    text3: {
        fontFamily: 'Poppins-Medium',
        fontSize: RFValue(14),
        color: '#f9f9f9ff',
        borderBottomColor: 'black',
        borderBottomWidth: 1
    },
    text2: {
        fontFamily: 'Poppins-Medium',
        fontSize: RFValue(10),
        color: '#080808ff',
        paddingTop: 5,
        fontWeight: 500,
        textAlign: 'center'
    },
    bottomCard: {
        width: screenWidth * 100,
        height: screenHeight * 50,
        backgroundColor: '#00000077',
        position: 'absolute',
        top: 320,
        paddingVertical: RFValue(4),
        paddingHorizontal: RFValue(4),
        borderWidth: 1,
        borderColor: 'white'
    },
    desp: {
        fontFamily: 'Poppins-Medium',
        fontSize: RFValue(11),
        color: '#f9f9f9ff',
        textAlign: 'center',
        letterSpacing: RFValue(1),
        lineHeight: RFValue(20)
    },
})