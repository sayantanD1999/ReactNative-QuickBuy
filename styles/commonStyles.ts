import theme from "@/configs/theme";
import { StyleSheet } from "react-native";
import { spacingX } from "./spacing";

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  textCenter: {
    textAlign: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  input: {
    height: 45,
    borderRadius: 8,
    marginBottom: 5,
    fontSize: 12,
    backgroundColor: '#fff',
    fontFamily: theme.fonts.regular,
  },

  label: {
    position: "absolute",
    top: -10, // moves above border
    left: 12,
    backgroundColor: "#fff", // to cover border line behind text
    paddingHorizontal: 4,
    fontSize: 13,
    fontWeight: "600",
    color: "#1a4c8b", // blue label
    zIndex: 1,
  },
  required: {
    color: "red",
  },

  form: {
    backgroundColor: "#fff",
    padding: spacingX._15,
    // flex: 1,
    width: "100%",
    alignSelf: "center",
  },
  search: {
    marginBottom: 10,
    backgroundColor: "#fff",
    borderBlockColor: "#BFBFBF",
    height: 45,
    borderRadius: 8,
    fontSize: 12,
    fontFamily: "Barlow",
  },
  bottomBtn: {
    // position: "absolute",
    bottom: 10,
  },
  verifyBtn: {
    width: "auto",
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
    marginRight: 2,
  },
  verifyBtnTextSuccess: {
    color: theme.colors.verifySuccess,
    fontSize: 12,
  },
  verifyBtnTextPending: {
    color: theme.colors.verifyPending,
    fontSize: 12,
  },
  verifyBtnPending: {
    borderColor: theme.colors.verifyPending,
    backgroundColor: theme.colors.verifyPendingBg,
  },
  verifyBtnSuccess: {
    borderColor: theme.colors.verifySuccess,
    backgroundColor: theme.colors.verifySuccessBg,
  },
  textRegular: { fontFamily: "BarlowRegular" },
  textMedium: { fontFamily: "BarlowMedium" },
  textBold: { fontFamily: "BarlowBold" },
});
