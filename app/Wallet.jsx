import React from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { AntDesign } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";

const transactions = [
  { id: "1", type: "Received from bank", amount: "₦ 3,982.5", time: "3:00 PM", color: "green", icon: "downcircleo" },
  { id: "2", type: "Grocery Payment",    amount: "₦ 3,982.5", time: "3:00 PM", color: "red", icon: "upcircleo" },
  { id: "3", type: "Grocery Payment",   amount: "₦ 3,982.5", time: "3:00 PM", color: "red", icon: "upcircleo" },
  { id: "4", type: "Grocery Payment", amount: "₦ 3,982.5", time: "3:00 PM", color: "red", icon: "upcircleo" },
  { id: "5", type: "Grocery Payment", amount: "₦ 3,982.5", time: "3:00 PM", color: "red", icon: "upcircleo" },
  { id: "6", type: "Grocery Payment", amount: "₦ 3,982.5", time: "3:00 PM", color: "red", icon: "upcircleo" }
];

const Wallet = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <AntDesign name="arrowleft" size={24} color="black" />
      </TouchableOpacity>
      <Text style={styles.header}>Wallet</Text>
      <Text style={styles.balance}>₦0.00</Text>
      <Text style={styles.accountNumber}>Acc no: 23376661234</Text>
      
      <Text style={styles.historyHeader}>Payment history</Text>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transactionItem}>
            <AntDesign name={item.icon} size={24} color={item.color} style={styles.icon} />
            <View style={styles.transactionDetails}>
              <Text style={styles.transactionType}>{item.type}</Text>
              <Text style={styles.transactionTime}>{item.time}</Text>
            </View>
            <Text style={[styles.transactionAmount, { color: item.color }]}>{item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", marginTop: 50 },
  backButton: { position: "absolute", top: 10, left: 10, padding: 10, zIndex:200 },
  header: { fontSize: 22, fontWeight: "bold", color: Colors.primary, textAlign: "center", marginBottom: 10 },
  balance: { fontSize: 32, fontWeight: "bold", color: Colors.primary, textAlign: "center" },
  accountNumber: { fontSize: 14, textAlign: "center", color: "gray", marginBottom: 20 },
  historyHeader: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  transactionItem: { flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
  icon: { marginRight: 10 },
  transactionDetails: { flex: 1 },
  transactionType: { fontSize: 16, fontWeight: "bold" },
  transactionTime: { fontSize: 12, color: "gray" },
  transactionAmount: { fontSize: 16, fontWeight: "bold" }
});

export default Wallet;
