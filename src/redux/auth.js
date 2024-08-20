import toast from "react-hot-toast";
import { axiosInstance } from "../axios/axiosInterceptor";
import * as actionTypes from "./types";
import { getErrorMessage } from "../utility/getErrorMessage";
import { jwtDecode } from "jwt-decode";

//This action type to set a loading state
export const authStart = () => {
  return {
    type: actionTypes.AUTH_START,
  };
};

export const authSuccess = (token, user) => {
  return {
    type: actionTypes.AUTH_SUCCESS,
    token: token,
    user: user,
  };
};

export const authFailed = (error) => {
  console.log(error);
  return {
    type: actionTypes.AUTH_FAIL,
    error: error,
  };
};

export const auth = (email, password, navigate) => {
  return (dispatch) => {
    dispatch(authStart());
    const authData = {
      email: email,
      password: password,
    };

    axiosInstance
      .post("/public/authenticate", authData)
      .then((response) => {
        axiosInstance.defaults.headers["Access-Control-Allow-Origin"] = "*";
        const token = response.data?.token;
        const userRole  = response.data?.role
        dispatch(authSuccess(token, userRole));
        window.localStorage.setItem("token", token);
        window.localStorage.setItem("userRole", userRole);
        navigate("/");
      })
      .catch((err) => {
        toast.error(getErrorMessage(err));
      });
  };
};
