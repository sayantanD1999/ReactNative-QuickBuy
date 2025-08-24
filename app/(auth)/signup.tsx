import SignUp from "@/screenComponents/Signup";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";

export default function SignUpScreen() {
  const router = useRouter();

  return (
    <>
      {/* <View style={styles.container}> */}
      {/* <Text style={styles.title}>Sign Up</Text>
        <Button title="Already have an account?" onPress={() => router.push('/(auth)/signin')} /> */}
      <SignUp />
      {/* </View> */}
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, marginBottom: 20 },
});
