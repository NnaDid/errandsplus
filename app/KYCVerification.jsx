import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import Input from '../components/Input'
import { router } from 'expo-router';
import VerificationSuccessModal from '../components/VerifyKYCSuccess';

const KYCVerificationScreen = () => {
  const [nationalId, setNationalId]     = useState('04395889454540');
  const [bvn, setBvn]                   = useState('09094504950456');
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}> 
      

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/logo.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        {/* Title and subtitle */}
        <Text style={styles.title}>Verify Your Details</Text>
        <Text style={styles.subtitle}>
          Help us ensure a seamless and secure experience for you.
        </Text>

        {/* Input fields */}
        <Input
          label="National ID"
          value={nationalId}
          onChangeText={setNationalId}
          icon="checkmark"
          keyboardType="numeric"
          placeholder="National ID Number (NIN)"
        />

        <Input
          label="BVN"
          value={bvn}
          onChangeText={setBvn}
          icon="checkmark"
          keyboardType="numeric"
          placeholder="Bank Verification Number (BVN)"
        />

        {/* Terms text */}
        <Text style={styles.termsText}>
          By continuing you agree to our{' '}
          <Text style={styles.linkText}>Terms of Service</Text> and{' '}
          <Text style={styles.linkText}>Privacy Policy</Text>.
        </Text>

        {/* Verify button */}
        <TouchableOpacity style={styles.verifyButton} onPress={()=>setModalVisible(true)}>
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>
      </View>
      <VerificationSuccessModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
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
    top: 15,
    left: 20,
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  logoContainer: {
    paddingTop: 50,
    alignItems: 'center',
    marginVertical: 20,
  },
  logo: {
    width: 150,
    height: 80,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#0099ff',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    alignSelf: 'flex-start',
  },
  termsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  linkText: {
    color: '#0099ff',
  },
  verifyButton: {
    backgroundColor: '#0099ff',
    width: '100%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default KYCVerificationScreen;