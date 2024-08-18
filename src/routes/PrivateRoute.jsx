import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const [auth, setauth] = useState(false);
  const isValid = localStorage.getItem("isValid");
  useEffect(() => {
    setauth(isValid);
  }, [isValid]);

  return auth ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
