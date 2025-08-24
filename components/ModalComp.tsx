import { HEIGHT, spacingY } from "@/styles/spacing";
import { Entypo } from "@expo/vector-icons";
import React from "react";
import { Modal, StyleSheet, View } from "react-native";
import { Portal } from "react-native-paper";
import TextComp from "./TextComp";

const ModalComp = ({
  open,
  setOpen,
  children,
  heading,
  transparent = true,
  animationType = "slide",
}: any) => {
  return (
    <>
      <Portal>
        <Modal
          visible={open}
          onRequestClose={() => {
            setOpen(!open);
          }}
          animationType={animationType}
          transparent={transparent}
        >
          <View style={styles.backdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.header}>
                <TextComp content={heading} size="medium" weight="bold" />
                <Entypo
                  name="cross"
                  size={24}
                  color="#777"
                  onPress={() => setOpen(false)}
                />
              </View>
              <View
                style={{
                  top: spacingY._40,
                  bottom: spacingY._40,
                  width: "100%",
                  height: "auto",
                  maxHeight: "90%",
                }}
              >
                {children}
              </View>
            </View>
          </View>
        </Modal>
      </Portal>
    </>
  );
};

export default ModalComp;

const styles = StyleSheet.create({
  header: {
    width: "100%",
    backgroundColor: "transparent",
    position: "absolute",
    top: 5,
    // padding: 8,
    paddingLeft: 18,
    paddingTop: 6,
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
