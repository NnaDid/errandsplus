import { router } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { Svg, Path, Circle, Rect } from 'react-native-svg';

const AccountSetupScreen = () => {
  return (
    <SafeAreaView style={styles.container}> 

      <View style={styles.contentContainer}>
        <Text style={styles.title}>
          Finish Setting Up Your{'\n'}Account
        </Text>

        <View style={styles.illustrationContainer}>
             <Image source={require("../assets/images/setup.png")} style={styles.image} /> 
        </View>

        <Text style={styles.description}>
          Help Us Serve You Better with a{'\n'}Few Extra Details
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={() => router.push('/KYCVerification')}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
          <TouchableOpacity  onPress={() => router.push('/Login')}>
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
  timeText: {
    position: 'absolute',
    top: 40,
    left: 20,
    fontSize: 16,
    fontWeight: '600',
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
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 40,
  },
  illustrationContainer: {
    height: 240,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 40,
    lineHeight: 24,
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
    color: '#6B7280',
    fontSize: 16,
  },
});

export default AccountSetupScreen;