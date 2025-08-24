// screens/Profile.js
import React from "react";
import { View, Text } from "react-native";
import styles from "../../styles/styles";

export default function MyProfile() {
  const user = {
    name: "John Doe",
    email: "john@example.com",
    address: "123 Main St, City",
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profile</Text>
      <Text style={styles.title}>Name: {user.name}</Text>
      <Text style={styles.title}>Email: {user.email}</Text>
      <Text style={styles.title}>Address: {user.address}</Text>
    </View>
  );
}