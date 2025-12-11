import { View, Text, Platform, TouchableOpacity } from 'react-native'
import React from 'react'
import TabRoutes from './TabRoutes'
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';
import { screenHeight } from '../utils/context';
import LinearGradient from 'react-native-linear-gradient';
import { navigate } from '../utils/NavigationUtils';
import Report from '../screens/Report/Report';
import Products from '../screens/Products/Products';
import LoginDemoScreen from '../screens/Auth/LoginDemoScreen';
import CashEntries from '../screens/CashEntries/CashEntries';
import CustomDrawerContent from '../components/Drawer/CustomDrawerContent';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import AntDesign from '@react-native-vector-icons/ant-design';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
    return (

        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    backgroundColor: '#1a1a1a',
                    width: 280,
                },
                drawerActiveTintColor: '#4A90E2',
                drawerInactiveTintColor: '#fff',
                drawerLabelStyle: {
                    fontSize: 14,
                    fontWeight: '600',
                },
            }}
            drawerContent={props => <CustomDrawerContent {...props} />}
        >
            <Drawer.Screen
                name="TabRoutes"
                component={TabRoutes}
                options={{
                    drawerLabel: 'Home',
                    drawerIcon: ({ color }) => (
                        <Text>🏠</Text>
                    ),
                }}
            />

            <Drawer.Screen
                name="Purchased Products"
                component={Products}
                options={{
                    drawerLabel: 'Purchased Products',
                    drawerIcon: ({ color, size }) => (
                        <Text>📦</Text>
                    ),
                }}
            />

            <Drawer.Screen
                name="Cash Records"
                component={CashEntries}
                options={{
                    drawerLabel: 'Cash Records',

                    drawerIcon: ({ color, size }) => (
                        <Text>💰</Text>

                    ),
                }}
            />

            <Drawer.Screen
                name="Report"
                component={Report}
                options={{
                    drawerLabel: 'Report',
                    drawerIcon: ({ color }) => (
                        <Text>⚙️</Text>
                    ),
                }}
            />
            {/* <Drawer.Screen
                name="LoginDemo"
                component={LoginDemoScreen}
                options={{
                    drawerLabel: 'LoginDemo',
                    drawerIcon: ({ color }) => (
                        <Text>⚙️</Text>
                    ),
                }}
            /> */}
        </Drawer.Navigator>

    )
}


export default DrawerNavigation

