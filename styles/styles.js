// styles.js
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  card: { padding: 15, marginVertical: 8, backgroundColor: "#f8f8f8", borderRadius: 10 },
  title: { fontSize: 16, fontWeight: "500" },
  price: { fontSize: 14, color: "gray" },
  image: { width: "100%", height: 120, borderRadius: 10, marginBottom: 8 },
  button: { backgroundColor: "#007BFF", padding: 12, borderRadius: 10, marginTop: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
