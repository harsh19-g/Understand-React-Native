import React, { JSX } from 'react'

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  useColorScheme,
} from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// import { TextInput } from 'react-native/types_generated/index';

function App():JSX.Element{
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaView style = {styles.container}>
    <View>
      <Text style={isDarkMode ? styles.whiteText : styles.darkText}>
        Hello World
      </Text>
    </View>
    </SafeAreaView>

  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: "center"
  },
  whiteText: {
    color: '#FFF'
  },
  darkText:{
    color: "#000"
  } 
});
export default App;