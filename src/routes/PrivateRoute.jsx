import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const [auth, setauth] = useState(false);
  const isValid = localStorage.getItem("isValid");
  const navigate = useNavigate();
  useEffect(() => {
    if (isValid) {
      setauth(true);
      navigate("/");
    }
  }, [isValid]);//eslint-disable-line

  return auth ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
