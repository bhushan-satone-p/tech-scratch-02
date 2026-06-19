import HeadingButton from "../components/HeadingButton";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import FormikError from "../components/FormikError";
import AnimatedHeading from '../components/AnimatedHeading';

const ContactForm = () => {
  const initialValues = {
    firstName: "",
    lastName: "",
    emailId: "",
    phoneNumber: "",
    message: "",
  };

  const validationSchema = Yup.object().shape({
    firstName: Yup.string()
      .min(2, "Too Short!")
      .max(50, "Too Long!")
      .matches(/^[^0-9]*$/, "Numbers are not allowed in the name")
      .matches(/^\S*$/, "Spaces are not allowed in the name")
      .matches(/^[a-zA-Z]+$/, "Only alphabetic characters are allowed")
      .required("First Name is required"),
    lastName: Yup.string()
      .min(2, "Too Short!")
      .max(50, "Too Long!")
      .matches(/^[^0-9]*$/, "Numbers are not allowed in teh name")
      .matches(/^\S*$/, "Spaces are not allowed in the name")
      .matches(/^[a-zA-Z]+$/, "Only alphabetic character are allowed")
      .required("Last Name is required"),
    emailId: Yup.string()
      .email("Invalid email format")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email format (e.g., user@example.com)",
      )
      .required("Email ID is required"),
    phoneNumber: Yup.string()
      .matches(/^[7-9]\d{9}$/, "Please enter a valid Mobile Number")
      .min(10, "must be at least 10 digits")
      .max(10, "Cannot exceed 10 digits")
      .required("Contact number is required"),
    message: Yup.string().required("A brief description is required"),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log("formData :-", values);
    setTimeout(() => {
      alert(
        "Thank you for reaching out! Our digital experts will respond with smart solutions promptly.",
      );
      setSubmitting(false);
      resetForm();
    }, 1200);
  };

  const headingOne = [
    {text: 'Get in Touch'}
  ];

  return (
    <section className="py-12">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 xl:gap-60 items-center">
        {/* ----- ----- left side ----- ----- */}
        <div className="space-y-8">
          <div>
            <HeadingButton text="contact us" />
            {/* <h1 className="text-5xl mt-4">Get in Touch</h1> */}
            <AnimatedHeading textChunks={headingOne} className='mt-4' />
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-3.5 bg-[#1c1c1c] py-4 px-5 rounded-full">
              <div className="bg-(--secondary-color) w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                <img src="./images/svg/location.svg" alt="location" />
              </div>
              <div>
                <p className="font-semibold text-lg">Office location</p>
                <p className="text-(--text-color)">
                  123 Innovation Drive, Suite 400, Tech City, CA 90210
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 bg-[#1c1c1c] py-4 px-5 rounded-full">
              <div className="bg-(--secondary-color) w-10 h-10 rounded-full flex items-center justify-center">
                <img src="./images/svg/mailId.svg" alt="mailId" />
              </div>
              <div>
                <p className="font-semibold text-lg">Mail Id</p>
                <a
                  className="text-(--text-color)"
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
                <p className="font-semibold text-lg">Contact</p>
                <a className="text-(--text-color)" href="tel:+15551234567">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-sm">First name</label>
                  <Field
                    type="text"
                    placeholder="First name"
                    className="form-control"
                    name="firstName"
                  />
                  <FormikError name="firstName" />
                </div>
                <div className="space-y-4">
                  <label className="text-sm">Last name</label>
                  <Field
                    type="text"
                    placeholder="Last name"
                    className="form-control"
                    name="lastName"
                  />
                  <FormikError name="lastName" />
                </div>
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
                  className="w-full h-32 border-2 border-(--secondary-color)/20 rounded-lg px-4 py-3 outline-2 focus:outline-(--primary-color)"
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
