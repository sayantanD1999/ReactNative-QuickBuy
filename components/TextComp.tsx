import React from "react";
import { StyleSheet, Text } from "react-native";

type TextAlign = "auto" | "left" | "right" | "center" | "justify";

interface TextCompProps {
  content?: string;
  size?: "" | "large" | "small" | "medium";
  weight?: "" | "bold";
  color?: string;
  align?: TextAlign;
  underline?: boolean;
  onPress?: () => void;
}

const TextComp = ({
  content = "",
  size = "",
  weight = "",
  color = "",
  align = "left",
  underline = false,
  onPress = () => {},
}: TextCompProps) => {
  return (
    <>
      <Text
        onPress={onPress}
        style={[
          styles.text,
          size === "large" && styles.largeText,
          size === "small" && styles.smallText,
          size === "medium" && styles.mediumText,
          weight === "bold" && { fontWeight: "bold" },
          color && { color: color },
          align && { textAlign: align },
          underline && {
            textDecorationLine: "underline",
            textDecorationColor: color,
          },
        ]}
      >
        {content}
      </Text>
    </>
  );
};

export default TextComp;

const styles = StyleSheet.create({
  text: {
    // fontFamily: "BarlowRegular",
    width: "100%",
    fontSize: 16,
    fontWeight: "400",
    // color: "#000",
  },
  largeText: {
    fontFamily: "BarlowBold",
    fontSize: 32,
    // fontWeight: "600",
  },
  smallText: {
    fontFamily: "BarlowRegular",
    fontSize: 14,
    // fontWeight: "300",
  },
  mediumText: {
    fontFamily: "BarlowMedium",
    fontSize: 20,
    // fontWeight: "400",
  },
});
