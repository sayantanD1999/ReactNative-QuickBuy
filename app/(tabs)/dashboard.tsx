import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import productsData from "../../data/products";
import styles from "../../styles/styles";
import { router } from "expo-router";

export default function Dashboard({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Products</Text>
      <FlatList
        data={productsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.price}>${item.price}</Text>
            <View style={{ flexDirection: "row", marginTop: 10 }}>
              <TouchableOpacity
                style={[styles.button, { flex: 1, marginRight: 5 }]}
                onPress={() => router.push({ pathname: '/screens/cart', params: { product: JSON.stringify(item) } })}
              >
                <Text style={styles.buttonText}>Add to Cart</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, { flex: 1, backgroundColor: "#FF5733" }]}
                onPress={() => router.push({ pathname: '/screens/whishlist', params: { product: JSON.stringify(item) } })}
              >
                <Text style={styles.buttonText}>Wishlist</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
