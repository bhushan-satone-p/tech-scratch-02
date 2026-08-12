import { Link, useLocation } from "react-router-dom";
import { quickLinks, policies } from "../data/footerMenu";
import FooterMenu from "../components/FooterMenu";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <img
        src="./images/footer-bg.png"
        alt="Footer Background"
        className="absolute inset-0 w-full h-full object-cover opacity-18 z-0 pointer-events-none"
      />

      {/* <div className="absolute inset-0 bg-black/90 z-10 pointer-events-none"></div> */}

      <div className="relative z-10 max-w-326 mx-auto grid grid-cols-1 xl:grid-cols-12 gap-20 xl:gap-28 py-20 px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-4">
            <Link to="/">
              <img
                src="./images/logo.png"
                alt="logo"
                className="w-36 sm:w-48 h-14 object-contain"
                loading="lazy"
              />
            </Link>
          </div>
          <h3 className="capitalize text-lg sm:text-xl font-semibold text-white">
            technology redefining business progress
          </h3>
          <p className="text-gray-300 text-base font-light">
            Driving transformation through innovative technology, we deliver
            trusted digital growth solutions tailored to your unique business
            needs.
          </p>
        </div>

        <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <FooterMenu
            title="quick links"
            links={quickLinks}
            currentPath={location.pathname}
          />

          <FooterMenu
            title="policies"
            links={policies}
            currentPath={location.pathname}
          />

          <div>
            <h4 className="capitalize mb-8 text-lg sm:text-xl font-semibold text-white">
              reach us
            </h4>
            <div className="flex flex-col gap-3 text-gray-300">
              <p>XYZ Private Limited</p>
              <p>123 Innovation Drive, Suite 400, Tech City, CA 90210</p>
              <a
                href="mailto:dummy@gmail.com"
                className="hover:text-(--primary-color) transition-colors"
              >
                Dummy@gmail.com
              </a>
              <a
                href="tel:+15551234567"
                className="hover:text-(--primary-color) transition-colors"
              >
                +1 (555) 123-4567
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <div className="h-px w-full bg-gray-100"></div>
        <p className="text-center py-4">
          Copyrights ©{currentYear}. ( Company Name ). All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
