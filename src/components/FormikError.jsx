import { ErrorMessage } from "formik";

const FormikError = ({ name }) => {
  return (
    <ErrorMessage
      name={name}
      component="div"
      className="text-red-500 text-sm mt-1 font-medium"
    />
  );
};

export default FormikError;
