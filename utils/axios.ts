/* eslint-disable no-return-assign */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import axios from "axios";
// import { appRoutes } from "./constants";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response.status == 401) {
      // deleteCookie("isSupport");
      // deleteCookie("authToken");
      // location.replace(appRoutes.LOGIN);
    }
    return error.response;
    // Promise.reject(
    //   (error.response && error.response.data) || "Something went wrong"
    // );
  }
);

api.interceptors.request.use(
  (config) => {
    // if (hasCookie("authToken")) {
    //   config.headers["Authorization"] = "Bearer " + `${getCookie("authToken")}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
