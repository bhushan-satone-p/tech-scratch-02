import { Link, useLocation } from "react-router-dom";
import { headerMenu } from "../data/headerMenu";
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="sticky! top-3! z-50 x-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0">
        <div className="max-w-326 mx-auto px-6 xs:px-12 sm:px-16 lg:px-18 flex justify-between items-center rounded-full bg-black/2 backdrop-blur-3xl border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(181,242,56,0.15)] py-2.5 transition-all duration-300 hover:border-(--primary-color)/30 hover:shadow-[0_4px_30px_rgba(0,0,0,0.7),0_0_25px_rgba(181,242,56,0.25)]">
          {/* ----- ----- logo ----- ----- */}
          <Link to="/" className="flex items-center gap-2">
            <img src="./images/logo.png" alt="logo" className="w-34 sm:w-42 h-12" />
          </Link>

          {/* ----- ----- desktop navigation ----- ----- */}
          <div className="hidden lg:flex items-center gap-2 lg:gap-4">
            {headerMenu.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-1.5 py-2.5 text-base lg:text-xl hover:text-(--primary-color) ${isActive ? "text-(--primary-color)" : ""}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* ----- ----- mobile menu button ----- ----- */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-xl">
              {isOpen ? <IoClose /> : <GiHamburgerMenu />}
            </button>
          </div>
        </div>

        {/* ----- ----- mobile navigation drawer ----- ----- */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-(--bg-color) animate-in slide-in-from-top">
            <div className="container mx-auto flex flex-col p-6 gap-4">
              {headerMenu.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`${location.pathname === link.path ? "text-(--primary-color)" : ""}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Header;
