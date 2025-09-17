import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const NotFound = () => {
  return (
    <View style={styles.container}>
      <Text> Not found </Text>
    </View>
  )
}

export default NotFound;

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  }
})