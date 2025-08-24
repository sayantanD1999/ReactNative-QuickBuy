import { commonStyles } from "@/styles/commonStyles";
import React from "react";
import { TextInput } from "react-native-paper";

const SearchInput = ({ placeholder = "Search", onType = () => {} }: any) => {
  return (
    <>
      {/* Search Bar */}
      <TextInput
        placeholder={placeholder}
        mode="outlined"
        // value={search}
        onChangeText={(text)=>onType(text)}
        style={commonStyles.search}
        left={<TextInput.Icon icon="magnify" />}
      />
    </>
  );
};

export default SearchInput;
