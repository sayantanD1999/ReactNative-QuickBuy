import theme from "@/configs/theme";
import { commonStyles } from "@/styles/commonStyles";
import { HEIGHT, spacingX, spacingY } from "@/styles/spacing";
import { AntDesign } from "@expo/vector-icons";
import * as React from "react";
import { Controller } from "react-hook-form";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-paper";
import DateInput from "./DateInput";
import MixedList from "./MixedList";
import ModalComp from "./ModalComp";

const OptionModal = ({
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
  type,
}: any) => {
  const [visible, setVisible] = React.useState(false);

  const handlePress = () => {
    console.log("pressed");
    setVisible(true);
  };

  const options = [
    { id: 1, type: "text", value: "Alice" },
    { id: 2, type: "text", value: "Bob" },
    { id: 3, type: "text", value: "Charlie" },
    { id: 4, type: "text", value: "David" },
    { id: 5, type: "text", value: "Eva" },
  ];

  const selectedVal = (val: any) => {
    console.log("Selected Val", val);
    // setValue(val)
    setVisible(false)
  };

  return (
    <View>
      <ModalComp
        open={visible}
        setOpen={setVisible}
        heading={`Select ${label}`}
      >
        {type === "list" && (
          <MixedList searchBar={true} data={options} onSelect={selectedVal} />
        )}
        {type === "date" && <DateInput />}
      </ModalComp>

      <View
        style={{
          marginBottom: 10,
          position: "relative",
          paddingBottom: spacingY._20,
        }}
      >
        <TouchableOpacity activeOpacity={0} onPress={handlePress}>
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
                label={label}
                // error={!!errorMsg}
                readOnly={true}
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
                  type == "list" ? (
                    <TextInput.Icon
                      style={{
                        width: spacingX._40,
                        marginRight: spacingX._10,
                      }}
                      icon={() => (
                        <AntDesign
                          name="down"
                          size={20}
                          onPress={handlePress}
                          color="#777"
                        />
                      )}
                    />
                  ) : type == "date" ? (
                    <TextInput.Icon
                      style={{
                        width: spacingX._40,
                        marginRight: spacingX._10,
                      }}
                      icon={() => (
                        <AntDesign
                          name="calendar"
                          size={20}
                          onPress={handlePress}
                          color="#777"
                        />
                      )}
                    />
                  ) : null
                }
              />
            )}
            name={name}
          />
        </TouchableOpacity>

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
    </View>
  );
};

export default OptionModal;
const styles = StyleSheet.create({
  header: {
    width: "95%",
    backgroundColor: "transparent",
    position: "absolute",
    top: 5,
    padding: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    backgroundColor: "white",
    borderRadius: 15,
    paddingTop: spacingY._20,
    // paddingBottom: spacingY._60,
    paddingVertical: spacingY._40,
    paddingHorizontal: spacingY._20,
    minHeight: HEIGHT * 0.3, // 30% of screen height
    maxHeight: HEIGHT * 0.7, // 70% of screen height
    width: "85%",
  },
});
