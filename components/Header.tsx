import React from "react";
import { View } from "react-native";
import TextComp from "./TextComp";

const Header = ({content, align}: any) => {
  return (
    <View>
      <TextComp content={content} size="medium" weight="bold" />
    </View>
  );
};

export default Header;
