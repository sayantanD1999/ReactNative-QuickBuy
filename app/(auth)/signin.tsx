import theme from "@/configs/theme";
import Signin from "@/screenComponents/Signin";
import { Button } from "@react-navigation/elements";
import { useRouter } from "expo-router";
import { ImageBackground, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import { setLoading, signIn } from "../../redux/slice/authSlice";

export default function SignInScreen() {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleSignIn = () => {
    dispatch(setLoading(false));
    dispatch(signIn({ name: "John Doe" }));
    // router.replace('/(tabs)/dashboard');
  };

  return (
    <ImageBackground
      source={theme.imgs.openingImg}
      resizeMode="cover"
      style={{ height: "100%" }}
    >
      <Button style={{marginTop: 100}} onPress={() => router.push('/(auth)/signup')}> signup </Button>
      <Button style={{marginTop: 100}} onPress={() => router.push('/(tabs)/dashboard')}> dashboard </Button>
      <Signin/>
      {/* <Text style={styles.title}>Sign In</Text>
      <Button title="Sign In" onPress={handleSignIn} />
      <Button title="Go to Sign Up" onPress={() => router.push('/(auth)/signup')} /> */}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, marginBottom: 20 },
});
