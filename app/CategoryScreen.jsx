import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const categories = [
    { id: "1", name: "Meat",        image: require("../assets/images/products/cateories/list/c1.png")  },
    { id: "2", name: "Egg",         image: require("../assets/images/products/cateories/list/c2.png") },
    { id: "3", name: "Cooking Oil", image: require("../assets/images/products/cateories/list/c3.png") },
    { id: "4", name: "Fish",        image: require("../assets/images/products/cateories/list/c4.png") },
    { id: "5", name: "Dairy",       image: require("../assets/images/products/cateories/list/c5.png") },
    { id: "6", name: "Vegetables",  image: require("../assets/images/products/cateories/list/c6.png") },
    { id: "7", name: "Rice",        image: require("../assets/images/products/cateories/list/c7.png") },
    { id: "8", name: "Crops",       image: require("../assets/images/products/cateories/list/c8.png") },
  ];
  
const { width } = Dimensions.get("window");
const CategoriesScreen = () => {
  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="chevron-back" size={24} color="#000" style={styles.backIcon} />
        <Text style={styles.title}>Categories</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#A9A9A9" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Store"
          placeholderTextColor="#A9A9A9"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredCategories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.categoryCard}             
          onPress={() =>
            router.push({
              pathname: "/ProductListingScreen",
              params: { category: item.name },
            })
          }>
            <Image source={item.image} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: width * 0.1, 
  },
  backIcon: {
    marginRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E90FF",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 15,
  },
  categoryCard: {
    backgroundColor: "#F9F9F9",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: "48%",
    aspectRatio: 1,
    elevation: 2,
  },
  categoryImage: {
    width: 50,
    height: 50,
    marginBottom: 10,
    borderRadius:25,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
});

export default CategoriesScreen;
