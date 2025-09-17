import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const ProductCard = ({
  image,
  name,
  price,
  onPress,
  onFavoriteUpdate,
  isFavoriteInitially = false,
  units = ["Pack", "Carton", "Bunch"],
  initialUnit = "Pack",
}) => {
  const [selectedUnit, setSelectedUnit] = useState(initialUnit);
  const [isFavorite, setIsFavorite]     = useState(isFavoriteInitially);

  const handleUnitPress = (unit) => {
    setSelectedUnit(unit); // Update the selected unit for this card
  };

  const handleFavoritePress = () => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState); // Toggle the favorite state
    onFavoriteUpdate({ image, name, price, selectedUnit }, newFavoriteState); // Notify the parent
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Favorite Button */}
      <TouchableOpacity  style={styles.favoriteButton} onPress={handleFavoritePress} >
        <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={24} color="#FF4B55" />
      </TouchableOpacity>

      {/* Product Image */}
      <Image source={image} style={styles.productImage} resizeMode="contain" />

      {/* Product Details */}
      <Text style={styles.productName} numberOfLines={2}>
        {name}
      </Text>

      {/* Unit Selection */}
      <View style={styles.unitsContainer}>
        {units.map((unit) => (
          <TouchableOpacity
            key={unit}
            style={[
              styles.unitButton,
              selectedUnit === unit && styles.selectedUnitButton,
            ]}
            onPress={() => handleUnitPress(unit)}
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

      {/* Price and Cart Section */}
      <View style={styles.bottomSection}>
        <Text style={styles.price}>₦{price}</Text>
        <TouchableOpacity style={styles.cartButton}>
          <Ionicons name="cart-outline" size={14} color="#FF4B55" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: width * 0.44,
    marginRight:8,
  },
  favoriteButton: {
    position: "absolute",
    right: 10,
    top: 10,
    zIndex: 1,
  },
  productImage: {
    width: "80%",
    height: 100,
    marginBottom: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0099ff",
    marginBottom: 10,
  },
  unitsContainer: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 15,
  },
  unitButton: {
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#FF4B55",
  },
  selectedUnitButton: {
    backgroundColor: "#FF4B55",
  },
  unitText: {
    fontSize: 8,
    color: "#FF4B55",
  },
  selectedUnitText: {
    color: "#FFFFFF",
  },
  bottomSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#333",
  },
  cartButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FF4B55",
  },
});

export default ProductCard;
