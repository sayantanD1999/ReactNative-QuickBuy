import { spacingY } from "@/styles/spacing";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import TextComp from "./TextComp";
import TouchOpac from "./TouchOpac";

const OTP = ({
  digits = 4,
  onPress = () => {},
  resendOTP = () => {},
  editInput = () => {},
}: any) => {
  const [otp, setOtp] = useState(["", "", "", "", ""]);

  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;

    setOtp(newOtp);

    if (newOtp.join("").length === digits) {
      onPress(newOtp.join(""));
    }

    if (text && index < otp.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  useEffect(() => {
    let arr = [];
    for (let i = 0; i < digits; i++) {
      arr.push("");
    }
    setOtp(arr);
  }, []);

  return (
    <View style={styles.container}>
      <TextComp
        content={`Enter the ${digits}-digit code we just sent to your mobile number`}
        color="#0A3D62"
        align="center"
      />
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(el) => {
              inputs.current[index] = el;
            }}
            value={digit}
            onChangeText={(text) =>
              handleChange(text.replace(/[^0-9]/g, ""), index)
            }
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="numeric"
            maxLength={1}
            style={styles.otpBox}
          />
        ))}
      </View>
      <View style={styles.container2}>
        <TouchOpac content="Resend OTP" size='small' underline={true} onPress={resendOTP} />

        <Text style={styles.separator}> | </Text>

        <TouchOpac
          content="Edit Phone Number ?"
          size='small'
          underline={true}
          onPress={resendOTP}
        />
      </View>
    </View>
  );
};

export default OTP;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: spacingY._10,
    paddingBottom: spacingY._30,
  },
  label: {
    fontSize: 16,
    color: "#0A3D62",
    marginBottom: 20,
    textAlign: "center",
  },
  otpContainer: {
    marginTop: spacingY._20,
    marginBottom: spacingY._20,
    flexDirection: "row",
    justifyContent: "center",
  },
  otpBox: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#f9f9f9",
    borderWidth: 1,
    borderColor: "#ddd",
    textAlign: "center",
    fontSize: 18,
    marginHorizontal: 5,
    elevation: 1, // for shadow on Android
    shadowColor: "#000", // for shadow on iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  container2: {
    width: '100%',
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  link: {
    fontSize: 14,
    color: "#1a4c8b", // blue clickable text
    textDecorationLine: "underline",
  },
  separator: {
    fontSize: 14,
    color: "#999",
    marginHorizontal: 8,
  },
});
