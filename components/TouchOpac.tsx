import theme from "@/configs/theme";
import React from "react";
import { TouchableOpacity } from "react-native";
import { TouchableRipple } from "react-native-paper";
import TextComp from "./TextComp";

const TouchOpac = ({
  ripple = false,
  content = "",
  size = "" as "" | "small" | "large" | "medium",
  onPress = () => {},
  underline = false,
}) => {
  return (
    <>
      {!ripple && (
        <TouchableOpacity onPress={onPress}>
          <TextComp
            content={content}
            size={size}
            color={theme.colors.secondaryText}
            underline={underline}
          />
        </TouchableOpacity>
      )}

      {ripple && (
        <TouchableRipple rippleColor="rgba(0, 0, 0, .32)" onPress={onPress}>
          <TextComp
            content={content}
            size={size}
            color={theme.colors.secondaryText}
            underline={underline}
          />
        </TouchableRipple>
      )}
    </>
  );
};

export default TouchOpac;
