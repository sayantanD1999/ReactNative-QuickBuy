import * as Font from "expo-font";
import { Slot, Stack } from "expo-router";
import { useEffect } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { PaperProvider } from "react-native-paper";
import { Provider } from "react-redux";
import "../global.css";
import { store } from "../redux/store";
export default function RootLayout() {
  useEffect(() => {
    (async () => {
      try {
        await Font.loadAsync({
          BarlowRegular: require("../assets/fonts/Barlow-Regular.ttf"),
          BarlowMedium: require("../assets/fonts/Barlow-Medium.ttf"),
          BarlowBold: require("../assets/fonts/Barlow-Bold.ttf"),
        });
      } catch (err) {
        console.warn(err);
      }
    })();
  }, []);

  return (
    <Provider store={store}>
      <PaperProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            {/* Splash + Auth + Tabs flows will be handled automatically */}
            {/* <Loader/> */}
            <Slot />
          </KeyboardAvoidingView>
        </Stack>
      </PaperProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
