import React, { useState, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Colors } from "../constants/Colors";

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
  
  const products = {
    Meat: [
      { id: "1", name: "Beef", description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.",     price: "₦5,000", units: ["Pack", "Carton", "Bunch"], image: require("../assets/images/products/meat2.png") },
      { id: "2", name: "Pork Meat",description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.", price: "₦5,000", units: ["Pack", "Carton", "Bunch"], image: require("../assets/images/products/chicken2.png") },
      { id: "3", name: "Chicken",description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.",   price: "₦3,500", units: ["Pack", "Carton", "Bunch"], image: require("../assets/images/products/chicken.png") },
    ],
    Rice: [
      { id: "4", name: "Local Rice", price: "₦2,500",description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.", units: ["Pack", "Carton", "Bunch"],             image: require("../assets/images/products/cateories/r1.png") },
      { id: "5", name: "Royal Stallion Rice", price: "₦7,000",description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.", units: ["Pack", "Carton", "Bunch"],    image: require("../assets/images/products/cateories/r2.png") },
      { id: "6", name: "Tomato Rice", price: "₦3,000",description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.",  units: ["Pack", "Carton", "Bunch"],           image: require("../assets/images/products/cateories/r3.png") },
      { id: "7", name: "Mama Gold Rice", price: "₦8,000", description:"Kellogg's corn flakes are crispy, toasted corn flakes, perfect for a simple, nutritious breakfast with milk or toppings.", units: ["Pack", "Carton", "Bunch"],        image: require("../assets/images/products/cateories/r4.png") },
    ],
  };

const ProductCategory = () => {
  const [selectedCategory, setSelectedCategory] = useState("Rice");
  const [favorites, setFavorites] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);

  const router          = useRouter();

  const addToFavorites = (product) => {
    setFavorites((prev) => [...prev, product]);
  };


  const selectProduct = (item)=>{
    router.push({
          pathname:'/ProductDetailsScreen',
          params: { product:JSON.stringify(item) },
        })
  };


  const handleFavoritePress = (item) => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState); // Toggle the favorite state
    // onFavoriteUpdate({ image:item.image, name:item.name, price:item.price, selectedUnit:item?.selectedUnit }, newFavoriteState); // Notify the parent
  };

  const viewAllCategory = ()=>{
    router.push("/CategoryScreen");
  }

  return (
    <ScrollView style={styles.container}>
      {/* Categories */}
      <View style={styles.categoryHeading}> 
        <Text style={styles.sectionTitle}>Categories</Text>
        <Text style={styles.sectionTitleViewAll} onPress={viewAllCategory}>View All </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
      >
        {categories.map((item) => (
          <TouchableOpacity key={item.id}
            style={[styles.categoryItem, selectedCategory === item.name && styles.selectedCategory,]}
            onPress={() => setSelectedCategory(item.name)}
          >
            <Image source={item.image} style={styles.categoryImage} />
            <Text style={[ styles.categoryText,selectedCategory === item.name && styles.selectedCategoryText,]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products */}
      <View style={styles.productsList}>
        {products[selectedCategory]?.map((item) => (
          <View key={item.id} style={styles.productCard}>
            <TouchableOpacity  style={styles.productImageHolder} onPress={() => selectProduct(item) }>
              <Image source={item.image} style={styles.productImage} /> 
              <Ionicons 
                  name={isFavorite ? "heart" : "heart-outline"} 
                  size={24} color="#FF4B55" 
                  style={[styles.favoriteButton]}  
                  onPress={() => {addToFavorites(item); handleFavoritePress(item)}} 
               />
                
            </TouchableOpacity>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>              
              <Text style={styles.productDesc}>{` ${item?.description.substring(0,50)} ...`}</Text>              
              <View style={styles.actionsRow}>
                <Text style={styles.productPrice}>{item.price}</Text>
                <TouchableOpacity style={styles.cartButton}>
                  <Ionicons name="cart-outline" size={18} color="#FF4B55" />
                </TouchableOpacity> 
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#FFF",
      padding: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 10,
      color: "#333",
    },
    categoriesList: {
      flexDirection: "row",
      marginBottom: 20,
    },
    categoryItem: {
      alignItems: "center",
      padding: 10,
      borderRadius: 10,
      backgroundColor: "#F0F0F0",
      marginRight: 10,
      flexDirection:'row',
      width: 180,
    },
    selectedCategory: {
      backgroundColor: "#FF4B55",
    },
    categoryText: {
      fontSize: 16,
      color: "#333",
      fontWeight: "bold",
      marginLeft: 10,
    },
    selectedCategoryText: {
      color: "#FFF",
    },
    categoryImage: {
      width: 30,
      height: 30,
      marginBottom: 5,
      borderRadius:15,
    },
    productsList: {
      paddingBottom: 20,
    },
    productCard: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 15,
      height:150,
      backgroundColor: "#fff",
      borderRadius: 8,
    //   padding: 10,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    productImageHolder:{
        width: 120, 
        backgroundColor: "#f9f9f9",
        height:150,
        padding: 10,
        textAlign:'center',
        alignItems:'center',
        justifyContent:'center',
    },
    productImage: {
      width: 70,
      height: 60,
      marginRight: 10,
    },
    productInfo: {
      flex: 1, 
      paddingHorizontal: 10,
    },
    productName: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#333",
    },
    productDesc:{
        fontSize: 10,
        color: "#777",
    },
    productPrice: {
      fontSize: 14,
      color: "#666",
      marginBottom: 5,
      fontWeight: "bold",
    },
    actionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        width:'90%'
      },
      cartButton: {
        backgroundColor: "#FFF",
        padding: 5,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: "#FF4B55",
      },
      favoriteButton: {
        marginLeft: 10,
        backgroundColor: "#FFF",
        padding: 5,
        borderRadius: 5, 
        position: "absolute",
        right: 10,
        top: 10,
        zIndex: 1, 
      },
      categoryHeading:{
        justifyContent:"space-between", 
        flexDirection:'row',
        width:"99%"
      },
      sectionTitleViewAll:{
        color:Colors.primary
      },
  });
  

export default ProductCategory;
