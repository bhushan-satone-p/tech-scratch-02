import { Link } from "react-router-dom";

const FooterMenu = ({ title, links, currentPath }) => {
  return (
    <div>
      <h4 className="capitalize mb-6 sm:mb-8 xl:mb-12 text-lg sm:text-xl font-semibold">
        {title}
      </h4>
      <ul className="flex flex-col gap-3 xl:gap-5">
        {links.map((link) => {
          const isActive = currentPath === link.path;
          return (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`hover:text-(--primary-color) text-lg ${isActive ? "text-(--primary-color)" : ""}`}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FooterMenu;
