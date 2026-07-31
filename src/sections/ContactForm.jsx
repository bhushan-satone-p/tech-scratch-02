import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import FormikError from "../components/FormikError";
import AnimatedHeading from "../components/AnimatedHeading";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const ContactForm = () => {
  const initialValues = {
    fullName: "",
    emailId: "",
    phoneNumber: "",
    message: "",
  };
  const MySwal = withReactContent(Swal);

  const validationSchema = Yup.object().shape({
    fullName: Yup.string()
      .min(2, "Please enter at least 2 characters")
      .max(50, "Too Long!")
      .matches(/^[^0-9]*$/, "Numbers are not allowed in the name")
      .matches(/^[a-zA-Z]+$/, "Only alphabetic characters are allowed")
      .required("This Full Name field is required"),
    emailId: Yup.string()
      .email("Invalid email format")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email format (e.g., user@example.com)",
      )
      .required("This email field is required"),
    phoneNumber: Yup.string()
      .matches(/^[7-9]\d{9}$/, "Please enter a valid Mobile Number")
      .min(10, "Please enter at least 10 digits")
      .max(10, "Cannot exceed 10 digits")
      .required("This phone field is required"),
    message: Yup.string()
      .min(20, "Please enter at least 20 characters")
      .required("This message field is required"),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log("formData :-", values);

    MySwal.fire({
      // --- --- --- you can pass JSX components directly as title or html
      title: <span className="text-2xl font-bold text-white">Success!</span>,
      html: (
        <p className="text-base font-light text-white">
          Thank you for reaching out! Our digital experts will respond with
          smart solutions promptly.
        </p>
      ),
      icon: "success",
      confirmButtonText: "Awesome",
      confirmButtonColor: "#d9ed92",
      background: "#1c1c1c", 
      color: "#000", // --- --- --- Keeps body text readable
      customClass: {
        confirmButton:
          "text-black font-semibold py-2.5 px-6 rounded-lg cursor-pointer",
      },
    }).then((result) => {
      // --- --- ---  Only reset the form once the user clicks "Awesome" or closes the modal
      if (result.isConfirmed || result.isDismissed) {
        setSubmitting(false);
        resetForm();
      }
    });
  };

  const headingOne = [{ text: "Get in Touch" }];

  return (
    <section className="py-14">
      <div className="max-w-326 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 xl:gap-60 items-center px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
        {/* ----- ----- left side ----- ----- */}
        <div className="space-y-8 max-w-120">
          <div>
            {/* <HeadingButton text="contact us" /> */}
            <span className="text-(--secondary-color) capitalize py-2.5 w-fit text-start">
              contact us
            </span>
            {/* <h1 className="text-5xl mt-4">Get in Touch</h1> */}
            <AnimatedHeading textChunks={headingOne} className="mt-4" />
            <p className="text-base font-light">
              Have questions? Contact us — we’re here to help!
            </p>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-3.5 bg-[#1c1c1c] py-4 px-5 rounded-full">
              <div className="bg-(--secondary-color) w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                <img src="./images/svg/location.svg" alt="location" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-semibold">
                  Office location
                </p>
                <p className="text-white text-base font-light">
                  123 Innovation Drive, Suite 400, Tech City, CA 90210
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 bg-[#1c1c1c] py-4 px-5 rounded-full">
              <div className="bg-(--secondary-color) w-10 h-10 rounded-full flex items-center justify-center">
                <img src="./images/svg/mailId.svg" alt="mailId" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-semibold">Mail Id</p>
                <a
                  className="text-white text-base font-light"
                  href="mailto:Dummy@gmail.com"
                >
                  Dummy@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3.5 bg-[#1c1c1c] py-4 px-5 rounded-full">
              <div className="bg-(--secondary-color) w-10 h-10 rounded-full flex items-center justify-center">
                <img src="./images/svg/contact.svg" alt="contact" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-semibold">Contact</p>
                <a
                  className="text-white text-base font-light"
                  href="tel:+15551234567"
                >
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ----- ----- Right Side ----- ----- */}
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          validateOnChange={true}
          validateOnBlur={true}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm">Full Name</label>
                <Field
                  type="text"
                  placeholder="Full Name"
                  className="form-control"
                  name="fullName"
                />
                <FormikError name="fullName" />
              </div>

              <div className="space-y-2">
                <label className="text-sm">Email</label>
                <Field
                  type="email"
                  placeholder="you@company.com"
                  className="form-control"
                  name="emailId"
                />
                <FormikError name="emailId" />
              </div>
              <div className="space-y-2">
                <label className="text-sm">Phone number</label>
                <Field
                  type="text"
                  placeholder="+91 985154826"
                  className="form-control"
                  name="phoneNumber"
                />
                <FormikError name="phoneNumber" />
              </div>
              <div className="space-y-2">
                <label className="text-sm">Message</label>
                <Field
                  as="textarea"
                  type="text"
                  className="w-full h-32 border-[#555] rounded-lg px-4 py-3 outline hover:outline-(primary-color) focus:outline-(--primary-color) mt-1"
                  name="message"
                />
                <FormikError name="message" />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg text-[#0a0a0a] bg-(--primary-color) py-3 cursor-pointer hover:bg-(--secondary-color)"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
};

export default ContactForm;
