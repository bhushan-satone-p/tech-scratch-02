import ContactForm from "../sections/ContactForm";
import FAQ from "../sections/FAQ";
import Seo from "../components/Seo";

const ContactUs = () => {
  return (
    <>
      <Seo
        title="Contact Our Experts for Digital Services"
        description="Reach out to our team for web, app, IoT, API development, and cybersecurity service inquiries."
        // imageUrl=""
        keywords={[
          "contact experts",
          "web development",
          "app development",
          "IoT services",
          "API",
          "cybersecurity",
        ]}
      />
      <ContactForm />
      <FAQ />
    </>
  );
};

export default ContactUs;
