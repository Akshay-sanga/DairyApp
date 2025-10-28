import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

import Icon from '@react-native-vector-icons/ionicons';
const App = () => {
  return (
    <SafeAreaView>
      <Icon name='home' size={24} color='black' />
      <Text>App</Text>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({})
