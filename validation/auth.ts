import * as Yup from "yup";

export const mobileRegex = /^[0-9]{10}$/;
export const emailRegex =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(in|com|org|net)$/;

export const siginFormSchema = Yup.object().shape({
  password: Yup.string().trim().required("Password is required"),
  email: Yup.string()
    .trim()
    .required("Email is required")
    .matches(emailRegex, "Provide valid Email Id"),
});

export const signupFormOneSchema = Yup.object().shape({
  name: Yup.string().trim().required("Full Name is required"),
  mobile: Yup.string()
    .trim()
    .required("Mobile number is required")
    .matches(mobileRegex, "Mobile number must be 10 digits"),
});

export const signupFormaAddressSchema = Yup.object().shape({
  house: Yup.string().trim().required("House Number is required"),
  area: Yup.string().trim().required("Area is required"),
  address_1: Yup.string().trim().required("This field is required"),
  address_type: Yup.string().trim().required("This field is required"),
});
