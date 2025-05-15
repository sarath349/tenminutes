import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Home from './src/home/Home'
import OnBoarding from './src/onBoarding/OnBoarding'
import Routes from './src/Routes'
import { ThemeProvider } from './src/context/ThemeContext';
const App = () => {
  return (
    <View style={styles.container}>
      return 
      
      <Routes />;

    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    flex:1
  }
})