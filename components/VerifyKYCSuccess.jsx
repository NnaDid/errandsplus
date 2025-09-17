import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../constants/Colors";

const { width } = Dimensions.get("window");

const VerificationSuccessModal = ({ visible, onClose }) => {
  const router = useRouter();

  const handleDone = () => {
    onClose();
    router.push("/(tabs)"); // Redirect to the home screen or relevant screen
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.iconContainer}>
            <Image
              source={require("../assets/images/check.png")}
              style={styles.checkIcon}
            />
          </View>

          <Text style={styles.title}>Verification Successful</Text>
          <Text style={styles.subtitle}>
            You can now purchase items and place orders.
          </Text>

          <TouchableOpacity style={styles.button} onPress={handleDone}>
            <Text style={styles.buttonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.88)", 
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: width * 0.99,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",  
    justifyContent: "center",
    flex:1,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  checkIcon: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    // tintColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.primary,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 19,
    color: "#f5f5f5",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 14,
    borderRadius: 5,
    width: width * 0.85,
    alignItems: "center",
    marginTop: 50,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default VerificationSuccessModal;
