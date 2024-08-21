import authReducer from "./auth/auth";
import userReducer from "./user/userReducer";

const reducer = {
  user: userReducer,
  auth: authReducer,
};

export default reducer;
