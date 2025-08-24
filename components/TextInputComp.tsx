import theme from "@/configs/theme";
import { commonStyles } from "@/styles/commonStyles";
import { spacingX, spacingY } from "@/styles/spacing";
import * as React from "react";
import { Controller } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-paper";

const TextInputComp = ({
  name,
  control,
  label,
  required,
  value,
  maxLength,
  setValue,
  placeholder = "",
  errorMsg = "",
  editable = true,
  verification = false,
  keyboardType = "",
  verificationPress = () => {},
  isInputVerified = false,
  regex = null,
}: any) => {
  return (
    <>
      <View
        style={{
          marginBottom: 10,
          position: "relative",
          paddingBottom: spacingY._20,
        }}
      >
        <Text style={commonStyles.label}>
          {label} {required &&  <Text style={commonStyles.required}>*</Text>}
        </Text>

        <Controller
          control={control}
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={commonStyles.input}
              mode="outlined"
              maxLength={maxLength ?? 100}
              placeholder={placeholder}
              label={undefined}
              // label={label + (required ? " *" : "")}
              // error={!!errorMsg}
              keyboardType={keyboardType}
              onBlur={onBlur}
              outlineColor={theme.colors.labelColor}
              activeOutlineColor={theme.colors.labelColor}
              onChangeText={onChange}
              value={value || ""}
              outlineStyle={{
                borderRadius: 7,
                borderColor: !errorMsg ? "#E6E6E6" : "red",
              }}
              right={
                verification ? (
                  <TextInput.Icon
                    style={{
                      width: spacingX._40 * 5,
                      marginRight: spacingX._40 * 2.5,
                    }}
                    icon={() => (
                      <TouchableOpacity
                        style={[
                          isInputVerified
                            ? commonStyles.verifyBtnSuccess
                            : commonStyles.verifyBtnPending,
                          commonStyles.verifyBtn,
                        ]}
                        onPress={verificationPress}
                      >
                        <Text
                          style={
                            isInputVerified
                              ? commonStyles.verifyBtnTextSuccess
                              : commonStyles.verifyBtnTextPending
                          }
                        >
                          {!isInputVerified ? `Verify ${label}` : "Verified"}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                ) : null
              }
            />
          )}
          name={name}
        />
        {errorMsg ? (
          <Text
            style={{
              color: "red",
              marginTop: 0,
              position: "absolute",
              bottom: 0,
            }}
          >
            {errorMsg}
          </Text>
        ) : null}
      </View>
    </>
  );
};

export default TextInputComp;
