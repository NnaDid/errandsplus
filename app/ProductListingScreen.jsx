import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";

const ProductListingScreen = () => {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");

  const { category } = useLocalSearchParams();
  const router = useRouter();

  const allProducts = {
    Meat: [
        { id: "1", name: "Beef",   description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.",   price: "₦5,000", units: ["Pack", "Carton", "Bunch"], image: require("../assets/images/products/meat2.png") },
        { id: "2", name: "Pork Meat",description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.", price: "₦5,000", units: ["Pack", "Carton", "Bunch"], image: require("../assets/images/products/chicken2.png") },
        { id: "3", name: "Chicken", description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.",  price: "₦3,500", units: ["Pack", "Carton", "Bunch"], image: require("../assets/images/products/chicken.png") },
      ],
      Rice: [
        { id: "4", name: "Local Rice", description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.", price: "₦2,500", units: ["Pack", "Carton", "Bunch"],             image: require("../assets/images/products/cateories/r1.png") },
        { id: "5", name: "Royal Stallion Rice", description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.", price: "₦7,000", units: ["Pack", "Carton", "Bunch"],    image: require("../assets/images/products/cateories/r2.png") },
        { id: "6", name: "Tomato Rice", price: "₦3,000", description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.",  units: ["Pack", "Carton", "Bunch"],           image: require("../assets/images/products/cateories/r3.png") },
        { id: "7", name: "Mama Gold Rice", price: "₦8,000", description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.",  units: ["Pack", "Carton", "Bunch"],        image: require("../assets/images/products/cateories/r4.png") },
      ],  
  };

  const filteredProd = allProducts[category]?.filter((prod) =>
    prod.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setProducts( filteredProd || []);
  }, [search]);

  const toggleFavorite = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId)
        ? prevFavorites.filter((id) => id !== productId)
        : [...prevFavorites, productId]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="arrow-back"
          size={24}
          color="#000"
          onPress={() => router.back()}
        />
        <Text style={styles.headerTitle}>{category}</Text>
        <Ionicons name="settings-outline" size={24} color="#000" />
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Store"
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Product List */}
      <ScrollView>
        {products.map((product) => (
          <View key={product.id} style={styles.productCard}>
            <Image source={product.image} style={styles.productImage} />
            <View style={styles.productDetails}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productDescription}>
                {`${product.description.substring(50)} ...`}
              </Text>
              <Text style={styles.productPrice}>{product.price}</Text>
              <TouchableOpacity
                style={[
                  styles.favoriteIcon,
                  favorites.includes(product.id) && styles.favoriteIconActive,
                ]}
                onPress={() => toggleFavorite(product.id)}
              >
                <Ionicons
                  name={
                    favorites.includes(product.id)
                      ? "heart"
                      : "heart-outline"
                  }
                  size={20}
                  color={favorites.includes(product.id) ? "#FF4B55" : "#666"}
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.cartButton}>
              <Ionicons name="cart-outline" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F0F0",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: "#000",
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    marginBottom: 15,
    padding: 10,
    borderRadius: 10,
    elevation: 2,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  productDescription: {
    fontSize: 12,
    color: "#777",
    marginVertical: 5,
  },
  productPrice: {
    fontSize: 16,
    color: "#FF4B55",
    fontWeight: "bold",
  },
  favoriteIcon: {
    position: "absolute",
    top: -5,
    left: -40,
    padding: 5,
    backgroundColor: "#FFF",
    borderRadius: 20,
  },
  favoriteIconActive: {
    backgroundColor: "#FFEBEE",
  },
  cartButton: {
    backgroundColor: "#FF4B55",
    padding: 8,
    borderRadius: 20,
  },
});

export default ProductListingScreen;
