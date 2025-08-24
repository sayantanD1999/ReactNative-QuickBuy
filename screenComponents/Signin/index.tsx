import ButtonComp from "@/components/ButtonComp";
import FormOverlay from "@/components/FormOverlay";
import TextInputComp from "@/components/TextInputComp";
import theme from "@/configs/theme";
import { commonStyles } from "@/styles/commonStyles";
import { siginFormSchema } from "@/validation/auth";
import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";


const Signin = () => {
  const formOptions: any = { resolver: yupResolver(siginFormSchema) };
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm(formOptions);
  const onSubmit = (data: any) => console.log(data);

  return (
    <FormOverlay>
      <TextInputComp
        name="email"
        label={"Email"}
        required={true}
        placeholder="Enter Email Id"
        control={control}
        errorMsg={errors?.email ? errors?.email?.message : ""}
      />
      <TextInputComp
        name="password"
        label={"Password"}
        required={true}
        placeholder="Enter Password"
        control={control}
        errorMsg={errors?.password ? errors?.password?.message : ""}
      />
      <View style={commonStyles.bottomBtn}>
        <ButtonComp
          text="Submit"
          color={theme.colors.primaryButtonInactive}
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </FormOverlay>
  );
};

export default Signin;
