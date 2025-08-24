import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const PillGroupBtn = () => {
  const [selected, setSelected] = useState("Home");

  const options = ["Home", "Work", "Dealership"];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Mark Address as <Text style={{ color: "red" }}>*</Text>
      </Text>
      <View style={styles.buttonRow}>
        {options.map((option) => {
          const isSelected = selected === option;
          return (
            <TouchableOpacity
              key={option}
              style={[styles.button, isSelected && styles.buttonSelected]}
              onPress={() => setSelected(option)}
            >
              <Text style={[styles.buttonText, isSelected && styles.buttonTextSelected]}>
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  label: {
    fontSize: 14,
    color: "#0d47a1",
    marginBottom: 8,
    fontWeight: "500",
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  buttonSelected: {
    backgroundColor: "#E0F7F1",
    borderColor: "#00C389",
  },
  buttonText: {
    color: "#666",
    fontSize: 14,
    fontWeight: "500",
  },
  buttonTextSelected: {
    color: "#00C389",
    fontWeight: "600",
  },
});

export default PillGroupBtn;
