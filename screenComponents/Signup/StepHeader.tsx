import { spacingY } from "@/styles/spacing";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface StepHeaderProps {
  title: string;
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
}

export default function StepHeader({
  title,
  currentStep,
  totalSteps,
  onBack,
}: StepHeaderProps) {
  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>

      {/* Title & Step Bar */}
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.stepsRow}>
          {Array.from({ length: totalSteps }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.step,
                index + 1 === currentStep
                  ? styles.activeStep
                  : styles.inactiveStep,
              ]}
            />
          ))}
        </View>
      </View>

      {/* Step Count */}
      <Text style={styles.stepCount}>
        <Text style={{ color: "#00C389" }}>{currentStep}</Text>/{totalSteps}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: - spacingY._30,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopEndRadius: 25,
    borderTopStartRadius: 25,
    elevation: 2,
  },
  backButton: {
    padding: 4,
  },
  center: {
    alignItems: "center",
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1565C0",
  },
  stepsRow: {
    flexDirection: "row",
    marginTop: 4,
  },
  step: {
    height: 4,
    borderRadius: 2,
    marginHorizontal: 3,
    width: 20,
  },
  activeStep: {
    backgroundColor: "#9CF1D2",
  },
  inactiveStep: {
    backgroundColor: "#E0E0E0",
  },
  stepCount: {
    fontSize: 14,
    fontWeight: "500",
  },
});
