import theme from "@/configs/theme";
import { Image } from "expo-image";
import React from "react";

const Logo = () => {
  return (
    <>
      <Image
        source={theme.imgs.logo}
        style={{ width: "80%", height: 100 }}
        contentFit="contain"
      />
    </>
  );
};

export default Logo;
