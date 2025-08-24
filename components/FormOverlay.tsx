import { commonStyles } from "@/styles/commonStyles";
import React from "react";
import { ScrollView } from "react-native";

const FormOverlay = ({ children }: any) => {
  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        // style={[ commonStyles.form]}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={commonStyles.form}
      >
        {children}
      </ScrollView>
    </>
  );
};

export default FormOverlay;

