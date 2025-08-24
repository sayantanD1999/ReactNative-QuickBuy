import theme from "@/configs/theme";
import { spacingY } from "@/styles/spacing";
import * as React from "react";
import { Button } from "react-native-paper";

const ButtonComp = ({
  loading = false,
  disabled = false,
  text = "",
  mode = "contained",
  color = theme.colors.primaryButtonActive,
  onPress = () => {},
}: any) => {
  return (
    <>
      <Button
        style={{
          alignSelf: "center",
          width: "100%",
          marginVertical: spacingY._20,
          backgroundColor: color,
        }}
        disabled={disabled}
        loading={loading}
        mode={mode}
        onPress={onPress}
      >
        {text}
      </Button>
    </>
  );
};

export default ButtonComp;
