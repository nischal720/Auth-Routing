import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { auth } from "../../../redux/auth";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const loginSchema = Yup.object().shape({
  email: Yup.string().email("Enter valid email address").required("Required"),
  password: Yup.string().required("Required"),
});

export const useLoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      dispatch(auth(values.email, values.password, navigate));
    },
  });

  return { formik };
};
