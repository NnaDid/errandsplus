import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/Colors";
import ConfirmTransactionModal from "../../components/ConfirmTransactionModal";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      name: "Cereal Mix",
      description: "2 Pack of Corn Flakes",
      pricePerUnit: 16.95,
      quantity: 2,
      image: require("../../assets/images/products/cateories/r1.png"),
    },
    {
      id: "2",
      name: "Cereal Mix",
      description: "2 Pack of Corn Flakes",
      pricePerUnit: 16.95,
      quantity: 1,
      image: require("../../assets/images/products/cateories/r4.png"),
    },
    {
      id: "3",
      name: "Cereal Mix",
      description: "2 Pack of Corn Flakes",
      pricePerUnit: 16.95,
      quantity: 3,
      image: require("../../assets/images/products/cateories/r4.png"),
    },
  ]);
  const [isTransactionModalVisible, setIsTransactionModalVisible] = useState(false);

  // Function to update quantity and price
  const updateQuantity = (id, action) => {
    const updatedCart = cartItems.map((item) => {
      if (item.id === id) {
        const newQuantity = action === "increment" ? item.quantity + 1 : item.quantity - 1;
        return {
          ...item,
          quantity: Math.max(1, newQuantity), // Prevent quantity from going below 1
        };
      }
      return item;
    });
    setCartItems(updatedCart);
  };

  // Calculate total price
  const calculateTotalPrice = () => {
    return cartItems
      .reduce((total, item) => total + item.pricePerUnit * item.quantity, 0)
      .toFixed(2);
  };

  // Remove item from cart
  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
  };


  // Update the checkout button press handler
  const handleCheckoutPress = () => {
    setIsTransactionModalVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="#000" />
        <Text style={styles.headerTitle}>Check out ({cartItems.length})</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#666" />
        <Text style={styles.searchInput}>Search Store</Text>
      </View>

      {/* Notice */}
      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          Orders made after 6pm will be delivered 48 hours later
        </Text>
      </View>

      {/* Cart Items */}
      <ScrollView style={styles.cartItemsContainer}>
        {cartItems.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productDetails}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productDescription}>{item.description}</Text>
              <Text style={styles.productPrice}>
                ₦{(item.pricePerUnit * item.quantity).toFixed(2)}
              </Text>
            </View>
            <View style={styles.quantityControls}>
              <TouchableOpacity
                onPress={() => updateQuantity(item.id, "decrement")}
                style={styles.quantityButton}
              >
                <Text style={styles.quantityText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantityValue}>{item.quantity}</Text>
              <TouchableOpacity
                onPress={() => updateQuantity(item.id, "increment")}
                style={styles.quantityButton}
              >
                <Text style={styles.quantityText}>+</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() => removeItem(item.id)}
              style={styles.deleteButton}
            >
              <Ionicons name="trash-outline" size={20} color="#FF4B55" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: ₦{calculateTotalPrice()}</Text>
        <TouchableOpacity 
          style={styles.checkoutButton}
          onPress={handleCheckoutPress}
        >
          <Text style={styles.checkoutButtonText}>Check Out</Text>
        </TouchableOpacity>
      </View>

      <ConfirmTransactionModal
        visible={isTransactionModalVisible}
        onClose={() => setIsTransactionModalVisible(false)}
        cartTotal={parseFloat(calculateTotalPrice())}
        itemCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
      />
      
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
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: "#999",
  },
  notice: {
    backgroundColor: "#FFEBEE",
    padding: 10,
    borderRadius: 0,
    marginBottom: 10, 
  },
  noticeText: {
    color: "#FF4B55",
    fontSize: 12,
    fontWeight: "bold",
  },
  cartItemsContainer: {
    flex: 1,
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    marginBottom: 10,
    padding: 10,
    borderRadius: 10,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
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
    fontSize: 14,
    color: "#777",
    marginVertical: 5,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF4B55",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  quantityButton: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F0F0",
    borderRadius: 8,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  quantityValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginHorizontal: 5,
  },
  deleteButton: {
    padding: 5,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 8,
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFF",
  },
});

export default Cart;
