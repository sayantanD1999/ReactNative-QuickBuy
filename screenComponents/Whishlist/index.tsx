import React, { useState } from "react";
import { View, Text, FlatList } from "react-native";
import styles from "../../styles/styles";

export default function Wishlist({ route }: any) {
  const { product } = route.params || {};
  const [wishlist, setWishlist] = useState(product ? [product] : []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Wishlist</Text>
      {wishlist.length === 0 ? (
        <Text>Your wishlist is empty.</Text>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
