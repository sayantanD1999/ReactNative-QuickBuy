import Logo from "@/components/Logo";
import TextComp from "@/components/TextComp";
import theme from "@/configs/theme";
import { spacingX, spacingY } from "@/styles/spacing";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import PersonalDetails from "./PersonalDetails";
import StepHeader from "./StepHeader";

const SignUp = () => {
  return (
    <>
      {/* <View style={{ position: "relative" }}> */}
      <View style={styles.container}>
        {/* Sign Up form components will go here */}
        <Image
          source={theme.imgs.signupGradient}
          style={{ width: "100%", height: 230 }}
          contentFit="cover"
          transition={500}
        />
        <View style={styles.box}>
          <Logo />
          <TextComp content="Get Started" size="large" />
          <Text>
            <TextComp content="Already have an account? " />
            <TextComp
              content="Sign In"
              size="small"
              weight="bold"
              onPress={() => {
                console.log("Navigate to Sign In");
                router.push('/(auth)/signin')
              }}
              color={theme.colors.primaryButtonActive}
            />
          </Text>
        </View>
      </View>
      <StepHeader
        title="Personal Details"
        currentStep={1}
        totalSteps={5}
        // onBack={() => navigation.goBack()}
      />
      <PersonalDetails />
      {/* <Address/> */}
    </>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  box: {
    position: "absolute",
    top: spacingY._20,
    left: spacingX._20,
  },
});
