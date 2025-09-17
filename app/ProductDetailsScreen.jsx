import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, FlatList, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";


const { width } = Dimensions.get("window");
const ProductDetailsScreen = () => {
  const router = useRouter();
//   const { name, image, description, price, units, imageUrl } = useLocalSearchParams();
  let { product } = useLocalSearchParams();
          product = JSON.parse(product);
  console.log("Product Units: ", product.units);

  const [quantity, setQuantity] = useState(2);
  const [selectedUnit, setSelectedUnit] = useState(product?.units[0] || "Pack");

  const relatedProducts = [
    {
      id: "1",
      name: "Golden Pen Spaghetti",
      price: "4.99",
      image: require("../assets/images/products/chicken.png"), 
      unit: "Kilo",
    },
    {
      id: "2",
      name: "Chicken Indomie",
      price: "4.99",
      image: require("../assets/images/products/meat2.png"), 
      unit: "Kilo",
    },
  ];

  const incrementQuantity = () => setQuantity(quantity + 1);
  const decrementQuantity = () => quantity > 1 && setQuantity(quantity - 1);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}> 
        <TouchableOpacity  onPress={() => router.back()} > 
             <Ionicons  name="arrow-back"   size={24} color="#000" />
        </TouchableOpacity>
        <Ionicons name="heart-outline" size={24} color="#FF4B55" />
      </View>

      {/* Product Image */}
      <Image
        source={ product.image } 
        style={styles.productImage}
        resizeMode="contain"
      />

      {/* Product Info */}
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{product?.name}</Text>
        <Text style={styles.productDescription}>{product?.description}</Text>

        {/* Unit Selector */}
        <Text style={styles.sectionTitle}>Measuring Unit:</Text>
        <View style={styles.unitsContainer}>
          {product?.units?.map((unit) => (
            <TouchableOpacity
              key={unit}
              style={[
                styles.unitButton,
                selectedUnit === unit && styles.selectedUnitButton,
              ]}
              onPress={() => setSelectedUnit(unit)}
            >
              <Text
                style={[
                  styles.unitText,
                  selectedUnit === unit && styles.selectedUnitText,
                ]}
              >
                {unit}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Price and Quantity */}
        <Text style={styles.price}>₦{product?.price}</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={decrementQuantity} style={styles.quantityButton}>
            <Text style={styles.quantityText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{quantity}</Text>
          <TouchableOpacity onPress={incrementQuantity} style={styles.quantityButton}>
            <Text style={styles.quantityText}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.subText}>
          {quantity} {selectedUnit}s of {product?.name}
        </Text>

        {/* Add to Cart Button */}
        <TouchableOpacity style={styles.addToCartButton}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
          <Ionicons name="cart-outline" size={18} color="#FF4B55" />
        </TouchableOpacity>
      </View>

      {/* Related Products */}
      <Text style={styles.sectionTitle}>Keep shopping</Text>
      <FlatList
        data={relatedProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.relatedProductCard}>
            <Image
              source={item.image}
              style={styles.relatedProductImage}
              resizeMode="contain"
            />
            <View>
              <Text style={styles.relatedProductName}>{item?.name}</Text>
              <Text style={styles.relatedProductPrice}>₦{item?.price}</Text>
              <Text style={styles.relatedProductUnit}>{item?.unit}</Text>
            </View>
          </View>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.relatedProductsList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    marginTop: width * 0.1, 
  },
  productImage: {
    width: "100%",
    height: 200,
    alignSelf: "center",
    marginBottom: 10,
  },
  productInfo: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#F8F8F8",
    marginBottom: 20,
  },
  productName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginTop: 10,
  },
  unitsContainer: {
    flexDirection: "row",
    marginVertical: 10,
  },
  unitButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#FF4B55",
    marginRight: 10,
  },
  selectedUnitButton: {
    backgroundColor: "#FF4B55",
  },
  unitText: {
    fontSize: 12,
    color: "#FF4B55",
  },
  selectedUnitText: {
    color: "#FFF",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginVertical: 10,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#FF4B55",
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  quantity: {
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 10,
  },
  subText: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
  },
  addToCartButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#FF4B55",
  },
  addToCartText: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "bold",
    marginRight: 5,
  },
  relatedProductsList: {
    marginVertical: 10,
  },
  relatedProductCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#F8F8F8",
    marginRight: 10,
  },
  relatedProductImage: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  relatedProductName: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#333",
  },
  relatedProductPrice: {
    fontSize: 12,
    color: "#666",
  },
  relatedProductUnit: {
    fontSize: 10,
    color: "#999",
  },
});

export default ProductDetailsScreen;
