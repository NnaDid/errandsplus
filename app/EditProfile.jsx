import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView } from "react-native";
import { useRouter, router } from "expo-router";
import { MaterialIcons, AntDesign } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";

const EditProfile = () => { 
  const [username, setUsername] = useState("Emeka David");
  const [fullName, setFullName] = useState("Eze Chukwu Emeka David");
  const [phone, setPhone] = useState("+234 | 7010885943");
  const [email, setEmail] = useState("emekad745@gmail.com");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <AntDesign name="arrowleft" size={24} color="black"  onPress={() => router.back()} />
      </TouchableOpacity>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Edit Profile</Text>
        
        <View style={styles.profileSection}>
          <Image source={{ uri: "https://via.placeholder.com/100" }} style={styles.avatar} />
          <TouchableOpacity style={styles.editIcon}>
            <MaterialIcons name="edit" size={18} color="black" />
          </TouchableOpacity>
        </View>

        {/* Profile Update Form */}
        <Text style={styles.label}>Username</Text>
        <TextInput style={styles.input} value={username} onChangeText={setUsername} />

        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />

        <Text style={styles.label}>Phone</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>




        {/* Change Password Section */}
        <Text style={styles.header}>Change Password</Text>
        
        <Text style={styles.label}>Old Password</Text>
        <TextInput style={styles.input} value={oldPassword} onChangeText={setOldPassword} secureTextEntry />

        <Text style={styles.label}>New Password</Text>
        <TextInput style={styles.input} value={newPassword} onChangeText={setNewPassword} secureTextEntry />

        <Text style={styles.label}>Confirm New Password</Text>
        <TextInput style={styles.input} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveText}>Update Password</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", marginTop: 50 },
  backButton: { position: "absolute", top: 10, left: 10, padding: 10, zIndex: 100 },
  header: { fontSize: 20, fontWeight: "bold", color: Colors.primary, textAlign: "center", marginBottom: 20, marginTop: 20 },
  profileSection: { alignItems: "center", marginBottom: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: "#ddd" },
  editIcon: { position: "absolute", top: 70, right: 140, backgroundColor: "#fff", borderRadius: 10, padding: 5 },
  label: { fontSize: 14, fontWeight: "bold", marginTop: 10 },
  input: { borderBottomWidth: 1, borderBottomColor: "gray", paddingVertical: 5, fontSize: 16 },
  saveButton: { backgroundColor: Colors.primary, padding: 15, borderRadius: 10, marginTop: 20, alignItems: "center" },
  saveText: { color: "white", fontSize: 18, fontWeight: "bold" },
});

export default EditProfile;
