import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  KeyboardAvoidingView,
  FlatList,
} from "react-native";
import AdsSection from "../../components/AdsSection";
import AdsFirstSection from "../../components/AdsFirstSecton";
import { Feather } from "@expo/vector-icons";
import { Colors } from "../../constants/Colors";
import ProductCard from "../../components/ProductCard"; 
import ProductCategory from "../../components/ProductCategory";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

const Index = () => {
  const [selectedUnit, setSelectedUnit] = useState('Pack');
  const [isFavorite, setIsFavorite] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const handleFavoriteUpdate = (product, isFavorite) => {
    setFavorites((prevFavorites) => {
      if (isFavorite) {
        return [...prevFavorites, product]; // Add to favorites
      }
      return prevFavorites.filter((item) => item.name !== product.name); // Remove from favorites
    });
    // show the list of favorites
    console.log(favorites);
  };

  const handleSlidePress = (link) => {
    // Handle navigation or action based on the link
    console.log('Navigate to:', link);
  };

  const handleProductSelect = (product) => {
    // Handle navigation or action based on the link
    console.log('selected product: ', product);
    router.push({
      pathname:'/ProductDetailsScreen',
      params: { 
          product:JSON.stringify(product)
      },
    })
  };

  const products = [
    {
      id: "1",
      name: "Cereal Mix..",
      price: "180.9",
      units: ["Pack", "Carton", "Bunch"],
      image: require('../../assets/images/products/p1.png'),
      imageUrl:"../assets/images/products/p1.png"
    },
    {
      id: "2",
      name: "Canned Sadden",
      price: "19.99",
      units: ["Pack", "Carton", "Bunch"],
      image: require('../../assets/images/products/p2.png'),
      imageUrl:"../assets/images/products/p2.png"
    },
    {
      id: "3",
      name:"Golden Pen Spa...",
      price:"19.99",
      units: ["Pack", "Carton", "Bunch"],
      image:require('../../assets/images/products/p3.png'),
      imageUrl:"../assets/images/products/p3.png"
    },
    {
      id: "4",
      name: "Chicken Indo..",
      price: "1209.99",
      units: ["Pack", "Carton", "Bunch"],
      image: require('../../assets/images/products/p4.png'),
      imageUrl:"../assets/images/products/p4.png"
    },
  ];

  return (
      <>
        <KeyboardAvoidingView style={styles.container}>
             {/* Header */}
            <View style={styles.header}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.logo}
              />
              <View style={styles.inputContainer}>
                <Feather name="search" size={24} color="black" />
                <TextInput
                  placeholder="Search Store"
                  style={styles.searchBar}
                />
              </View>
            </View> 
          <ScrollView > 
            {/* Ads Section */}
            <AdsFirstSection onSlidePress={handleSlidePress} />

            {/* Recent Purchases */}
            <View style={styles.section}>
               <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Recent Purchases</Text>
                  <Text style={styles.seeAll}>View all</Text>
                </View>
                <FlatList
                    data={products.slice(0,2)} 
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                      <ProductCard
                        image={item.image}
                        name={item.name}
                        price={item.price}
                        onFavoriteUpdate={handleFavoriteUpdate}
                        onPress={() => handleProductSelect(item)} 
                      />
                    )}
                    horizontal 
                    showsHorizontalScrollIndicator={false} 
                    contentContainerStyle={styles.flatListContent}
                  /> 
            </View>

            {/* Best Selling */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Best Selling</Text>
                <Text style={styles.seeAll}>See all</Text>
              </View>
              <FlatList
                data={products.slice(2,4)} 
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <ProductCard
                    image={item.image}
                    name={item.name}
                    price={item.price}
                    onFavoriteUpdate={handleFavoriteUpdate}
                    onPress={() => handleProductSelect(item)} 
                  />
                )}
                horizontal 
                showsHorizontalScrollIndicator={false} 
                contentContainerStyle={styles.flatListContent}
              /> 
            </View>

            {/* Ads Section */}
            <AdsSection
              imageSource={require("../../assets/images/advert/two.png")}
              title="20% OFF DURING THE WEEKEND"
              buttonText="Get Now"
              onPress={() => console.log("Ad Pressed")}
            />

            {/* Categories */}
            <ProductCategory title="Breakfast" products={products.slice(0,2)} />
          </ScrollView>
        </KeyboardAvoidingView>
      </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff", 
  },
  header: {
    flexDirection: "column",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    marginTop: width * 0.1, 
  },
  logo: {
    width: 100,
    height: 50,
    resizeMode: "contain",
    marginRight: 10,
  },
  searchBar: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 50,
    width:width * 0.7
  },
  inputContainer:{
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  banner: {
    alignItems: "center",
    marginVertical: 10,
  },
  bannerImage: {
    width: width * 0.9,
    height: 120,
    resizeMode: "contain",
  },
  section: {
    marginVertical: 5,
    paddingHorizontal: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
    marginHorizontal:10
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
  },
  seeAll: {
    fontSize: 12,
    color: "#007AFF",
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flatListContent: {
    paddingHorizontal: 10, 
  },

});

export default Index;
