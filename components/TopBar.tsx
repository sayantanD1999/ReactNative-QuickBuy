// components/TopBar.js
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";

const TopBar = () => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: "#fff",
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}
    >
      {/* Wishlist Button */}
      <TouchableOpacity onPress={() => router.push('/screens/whishlist')}>
        <Ionicons
          name="heart-outline"
          size={24}
          color="#333"
          style={{ marginRight: 20 }}
        />
      </TouchableOpacity>

      {/* Cart Button */}
      <TouchableOpacity onPress={() => router.push('/screens/cart')}>
        <Ionicons name="cart-outline" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );
};

export default TopBar;
