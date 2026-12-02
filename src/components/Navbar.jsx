import { ChefHat, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
const navLinks = [
  { label: "Home", path: "/" },
  { label: "Explore", path: "/explore" },
  { label: "Favourites", path: "/favourites" },
];
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="relative bg-main-background border-b border-borders">
      <div className="max-w-300 mx-auto px-6 h-19 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 focus:outline-primary-accent"
        >
          <div className="bg-primary-accent p-2.5 rounded-lg">
            <ChefHat size={22} className="text-white" />
          </div>

          <div>
            <h1 className="text-heading-text text-lg font-bold">
              Recipe Explorer
            </h1>
            <p className="text-descriptions text-[10px] tracking-widest">
              DISCOVER · COOK · ENJOY
            </p>
          </div>
        </Link>

        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end
                className={({ isActive }) =>
                  isActive
                    ? "text-primary-accent font-semibold text-sm border-b-2 border-primary-accent pb-0.5 focus:outline-primary-accent"
                    : "text-[#55594F] hover:text-primary-accent text-sm transition-colors focus:outline-primary-accent"
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link
          to="/favourites"
          aria-label="Favourites"
          className="hidden md:flex items-center justify-center
          w-10 h-10 rounded-full bg-white border border-borders
          text-primary-accent hover:bg-[#DDE7D8] transition-colors"
        >
          <Heart size={19} />
        </Link>

        <button
          type="button"
          aria-expanded={isOpen ? "true" : "false"}
          aria-controls="menu"
          aria-label="Toggle menu"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-primary-accent cursor-pointer"
        >
          {isOpen ? <X /> : <Menu size={26} />}
        </button>
      </div>
      <div
        id="menu"
        className="absolute top-19 w-full left-0 md:hidden z-10 bg-white px-6  shadow-lg text-center flex flex-col items-center"
      >
        {isOpen &&
          navLinks.map((link) => (
            <NavLink
              onClick={() => setIsOpen(false)}
              key={link.path}
              to={link.path}
              end
              className={({ isActive }) =>
                `block my-3.5 text-lg   ${
                  isActive
                    ? "text-primary-accent font-semibold text-sm border-b-2 border-primary-accent pb-0.5 focus:outline-primary-accent"
                    : "text-[#55594F] hover:text-primary-accent text-sm transition-colors border-none focus:outline-primary-accent"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
      </div>
    </nav>
  );
}

export default Navbar;
