import ButtonComp from "@/components/ButtonComp";
import FormOverlay from "@/components/FormOverlay";
import PillGroupBtn from "@/components/PillGroupBtn";
import TextInputComp from "@/components/TextInputComp";
import theme from "@/configs/theme";
import { commonStyles } from "@/styles/commonStyles";
import { signupFormOneSchema } from "@/validation/auth";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";

const Address = () => {
  const [isMobileVerified, setIsMobileVerified] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const formOptions: any = { resolver: yupResolver(signupFormOneSchema) };
  const {
    control,
    handleSubmit,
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

  return (
    <FormOverlay>
      <TextInputComp
        name="name"
        label={"Flat / House No. *"}
        placeholder="Enter Your House Number"
        control={control}
        errorMsg={errors?.house ? errors?.house?.message : ""}
      />

      <TextInputComp
        name="name"
        label={"Area/ Sector/ Locality *"}
        placeholder="Enter Your Locality"
        control={control}
        errorMsg={errors?.area ? errors?.area?.message : ""}
      />

      <TextInputComp
        name="name"
        label={"Address Line 1*"}
        placeholder="Enter Address"
        control={control}
        errorMsg={errors?.address_1 ? errors?.address_1?.message : ""}
      />
      <TextInputComp
        name="name"
        label={"Nearest Landmark"}
        placeholder="Enter Your House Number"
        control={control}
        errorMsg={errors?.name ? errors?.name?.message : ""}
      />

      <PillGroupBtn  />

      {/* <OptionModal/> */}

      <View style={commonStyles.bottomBtn}>
        <ButtonComp
          text="Save Address and Continue"
          color={theme.colors.primaryButtonInactive}
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </FormOverlay>
  );
};

export default Address;
