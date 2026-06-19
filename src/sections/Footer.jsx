import { Link, useLocation } from "react-router-dom";
import { quickLinks, policies } from "../data/footerMenu";
import FooterMenu from "../components/FooterMenu";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  return (
    <>
      <footer className="bg-(--bg-footer) ">
        <div className="container mx-auto grid grid-cols-1 xl:grid-cols-12 gap-20 xl:gap-28 py-20 md:py-36">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-4">
              {/* ----- ----- logo ----- ----- */}
              <Link to="/">
                <img src="./images/svg/logo.svg" alt="logo" />
              </Link>
            </div>
            <h3 className="capitalize text-xl font-bold">
              technology redefining business progress
            </h3>
            <p className="text-[#737373] text-lg">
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
              <h4 className="capitalize mb-8 xl:mb-12 text-xl font-bold">reach us</h4>
              <div className="flex flex-col gap-3">
                <p>XYZ Private Limited</p>
                <p>123 Innovation Drive, Suite 400, Tech City, CA 90210</p>
                <a href='mailto:dummy@gmail.com' className='hover:text-(--primary-color)'>Dummy@gmail.com</a>
                <a href='tel:+15551234567' className='hover:text-(--primary-color)'>+1 (555) 123-4567</a>
              </div>
            </div>
          </div>

        </div>
        <p className='text-center my-4 lg:my-5'>Copyrights ©{currentYear}. ( Company Name ). All rights reserved.</p>
      </footer>
    </>
  );
};

export default Footer;
