import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { router } from 'expo-router';

const VirtualPaymentScreen = () => {
  return (
    <SafeAreaView style={styles.container}> 

      <View style={styles.contentContainer}>
        <Text style={styles.title}>
          Personalized Virtual{'\n'}Payment Account
        </Text>

        <View style={styles.illustrationContainer}>
          {/* Card with Character */}
          {/* <View style={styles.cardContainer}> */}
             <Image source={require("../assets/images/personalized_virtual_acc.png")} style={styles.image} /> 
          {/* </View> */}

          {/* Coins */}
          <View style={[styles.coin, styles.coinOne]}>
            <View style={styles.coinInner} />
          </View>
          <View style={[styles.coin, styles.coinTwo]}>
            <View style={styles.coinInner} />
          </View>
        </View>

        <Text style={styles.description}>
          You now have a virtual account for{'\n'}secure payments.
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={() => router.push("/AccountSetUp")}>
            <Text style={styles.buttonText}> Learn More </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={()=> router.push("/Login")}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 40,
  },
  illustrationContainer: {
    height: 300,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardContainer: {
    width: 200,
    height: 120,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    position: 'relative',
  },
  coin: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0066ff',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinInner: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#fff',
  },
  coinOne: {
    top: '30%',
    left: '30%',
  },
  coinTwo: {
    top: '40%',
    right: '30%',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginTop: 40,
    marginBottom: 30,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#0099ff',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    width: '100%',
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  skipText: {
    color: '#666',
    fontSize: 16,
  },
});

export default VirtualPaymentScreen;