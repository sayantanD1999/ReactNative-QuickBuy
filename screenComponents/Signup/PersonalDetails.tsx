import ButtonComp from "@/components/ButtonComp";
import FormOverlay from "@/components/FormOverlay";
import OptionModal from "@/components/OptionModal";
import OTP from "@/components/OTP";
import TextInputComp from "@/components/TextInputComp";
import theme from "@/configs/theme";
import { commonStyles } from "@/styles/commonStyles";
import { signupFormOneSchema } from "@/validation/auth";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";

export default function PersonalDetails() {
  const [isMobileVerified, setIsMobileVerified] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const formOptions: any = { resolver: yupResolver(signupFormOneSchema) };
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm(formOptions);
  const onSubmit = (data: any) => console.log(data);

  useEffect(() => {
    console.log("Form Errors: ", errors);
  }, [errors]);

  const submitOTP = (val: string) => {
    console.log("OTP Submitted: ", val);
  };

  const resendOTP = () => {
    console.log("OTP Resent");
  };

  const selectedOption=()=>{

  }

  return (
    <FormOverlay>
      <TextInputComp
        name="name"
        label={"Full Name"}
        placeholder="Your Name"
        required={true}
        control={control}
        errorMsg={errors?.name ? errors?.name?.message : ""}
      />
      <TextInputComp
        name="mobile"
        label={"Mobile"}
        required={true}
        keyboardType="number-pad"
        placeholder="Enter Mobile Number"
        control={control}
        maxLength={10}
        verification={true}
        isInputVerified={isMobileVerified}
        verificationPress={() => console.log("Mobile Verified")}
        errorMsg={errors?.mobile ? errors?.mobile?.message : ""}
      />

      <TextInputComp
        name="kyc"
        label={"KYC"}
        // keyboardType=""
        placeholder="KYC Document Number"
        control={control}
        required={true}
        maxLength={10}
        verification={true}
        isInputVerified={isMobileVerified}
        verificationPress={() => console.log("KYC Verified")}
        errorMsg={errors?.mobile ? errors?.mobile?.message : ""}
      />

      {isOtpSent && (
        <>
          <OTP digits={4} onPress={submitOTP} resendOTP={resendOTP} />
        </>
      )}

      <TextInputComp
        name="referral_code"
        label={"Referral Code"}
        control={control}
      />

      <OptionModal
        name="options"
        label={"Options"}
        control={control}
        setValue={setValue}
        // value={}
        // selectedOption={}
        type="list"
      />

      <OptionModal name="options" label={"DOB"} control={control} type="date" />
      <View style={commonStyles.bottomBtn}>
        <ButtonComp
          text="Submit"
          color={theme.colors.primaryButtonInactive}
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </FormOverlay>
  );
}
