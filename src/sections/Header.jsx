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
      <nav className="relative z-100">
        <div className="container mx-auto flex justify-between items-center py-4 sm:py-7">
          {/* ----- ----- logo ----- ----- */}
          <Link to="/" className="flex items-center gap-2">
            <img src="./images/svg/logo.svg" alt="logo" />
          </Link>

          {/* ----- ----- desktop navigation ----- ----- */}
          <div className="hidden lg:flex items-center gap-2 lg:gap-4">
            {headerMenu.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative px-1.5 py-3.5 text-base lg:text-xl hover:text-(--primary-color)"
                >
                  {link.name}

                  {/* ----- ----- active underline ----- ----- */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-(--primary-color) transition-all"></span>
                  )}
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
