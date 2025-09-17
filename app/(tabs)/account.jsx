import React, { useState } from "react";
import { View, Text, Switch, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

const Account = () => {
  const router = useRouter();
  const [isEnabled, setIsEnabled] = useState(true);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  return (
    <View style={styles.container}>
      <View style={styles.profileSection}>
        <Image source={{ uri: "https://via.placeholder.com/100" }} style={styles.avatar} />
        <TouchableOpacity style={styles.editIcon}>
          <MaterialIcons name="edit" size={18} color="black" />
        </TouchableOpacity>
        <Text style={styles.name}>Eze Chukwu Emeka David</Text>
        <Text style={styles.email}>emekad745@gmail.com</Text>
      </View>

      <View style={styles.menuSection}>
        <MenuItem icon="person-outline"   label="Edit profile"  onPress={() => {  router.push('/EditProfile') }} />
        <MenuItem icon="wallet-outline"   label="Wallet"        onPress={() => {  router.push('/Wallet')  }} />
        <MenuItem icon="receipt-outline"  label="Order History" onPress={() => {  router.push('/OrderHistory') }} />
        <MenuItem icon="location-outline" label="See/Change Delivery Address" onPress={() => { router.push('/DeliveryAddress') }} />
      </View>

      <View style={styles.toggleSection}>
        <Text style={styles.toggleLabel}>Push notifications</Text>
        <Switch value={isEnabled} onValueChange={toggleSwitch} />
      </View>

      <TouchableOpacity>
        <Text style={styles.privacyPolicy}>Privacy policy</Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Text style={styles.logout}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const MenuItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Ionicons name={icon} size={20} color="black" style={styles.icon} />
    <Text style={styles.menuText}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
              container: { flex: 1, padding: 20, backgroundColor: "#fff", marginTop:50 },
              profileSection: { alignItems: "center", marginBottom: 20 },
              avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: "#ddd" },
              editIcon: { position: "absolute", top: 70, right: 150, backgroundColor: "#fff", borderRadius: 10, padding: 5 },
              name: { fontSize: 18, fontWeight: "bold", marginTop: 10 },
              email: { fontSize: 14, color: "gray" },
              menuSection: { marginVertical: 10 },
              menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
              icon: { marginRight: 10 },
              menuText: { fontSize: 16 },
              toggleSection: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 10 },
              toggleLabel: { fontSize: 16 },
              privacyPolicy: { color: "blue", marginVertical: 10 },
              logout: { color: "red", fontWeight: "bold", marginTop: 20 },
});

export default Account;
