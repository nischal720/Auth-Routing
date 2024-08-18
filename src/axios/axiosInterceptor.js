import Axios from "axios";
import { getBaseUrl } from "../utility/getBaseURL";
import { jwtDecode } from "jwt-decode";
const BASEURL = getBaseUrl();

export const axiosInstance = Axios.create({
  baseURL: BASEURL,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      const authDataString = localStorage.getItem("auth");
      const authData = JSON.parse(authDataString);
      let token = authData?.authToken;
      if (token) {
        if (!checkIfExpired(token)) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      // Initialize retry count if not already present
      config.__retryCount = config.__retryCount || 0;
      return config;
    } catch (err) {
      console.log(err);
    }
  },
  (err) => {
    return Promise.reject(err);
  }
);

export const checkIfExpired = (token) => {
  if (token && jwtDecode(token)) {
    const decoded = jwtDecode(token);
    const exp = decoded.exp;
    const iat = decoded.iat;
    const now = new Date();
    if (now.getTime() > exp * 1000) {
      return true;
    }
    if (now.getTime() < iat * 1000 - 60000) {
      alert("Wrong System Time \n Please correct your system time");
      return true;
    }
    return false;
  }
  return true;
};
