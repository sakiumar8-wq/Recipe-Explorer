import { ChefHat } from "lucide-react";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";
const exploreCategories = [
  "Chicken",
  "Seafood",
  "Pasta",
  "Vegetarian",
  "Dessert",
];
const Footer = () => {
  return (
    <footer className="bg-primary-accent flex flex-col gap-3 p-6">
      <div className="max-w-300 mx-auto grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pb-4 w-full justify-center ">
        <div className="flex flex-col gap-2 ">
          <Link
            to={"/"}
            className="text-soft-sage-hover flex  items-center gap-2 outline-none"
          >
            <ChefHat size={26} />
            <h2 className="font-bold text-2xl">Recipe Explorer</h2>
          </Link>
          <p className="text-soft-sage-hover font-medium">
            Discover delicious recipes and bring something special to your
            table.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-bold text-md text-main-background">
            Quick links
          </h2>
          <div className="flex flex-col gap-2.5">
            <Link
              to={"/"}
              className="w-fit font-medium text-soft-sage-hover hover:text-white text-sm transition-colors focus:outline-primary-accent"
            >
              Home
            </Link>
            <Link
              to={"/explore"}
              className="w-fit font-medium text-soft-sage-hover hover:text-white text-sm transition-colors focus:outline-primary-accent"
            >
              Explore Recipes
            </Link>
            <Link
              to={"/favourites"}
              className="w-fit font-medium text-soft-sage-hover hover:text-white text-sm transition-colors focus:outline-primary-accent"
            >
              Favourites
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-bold text-md text-main-background">
            Explore Categories
          </h2>
          <ul className="flex flex-col gap-2.5">
            {exploreCategories.map((exploreCat) => (
              <li
                key={exploreCat}
                className="list-none cursor-pointer w-fit font-medium text-soft-sage-hover hover:text-white text-sm transition-colors focus:outline-primary-accent"
              >
                {exploreCat}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-bold text-md text-main-background">
            Stay Connected
          </h2>
          <div className="flex gap-5">
            <Link className="font-bold text-soft-sage-hover cursor-pointer flex justify-center items-center">
              <FaFacebook size={22} />
            </Link>
            <Link className="text-soft-sage-hover cursor-pointer flex justify-center items-center">
              <FaInstagram size={22} />
            </Link>
            <Link className="text-soft-sage-hover cursor-pointer flex justify-center items-center">
              <FaXTwitter size={22} />
            </Link>
            <Link className="text-soft-sage-hover cursor-pointer flex justify-center items-center">
              <FaWhatsapp size={22} />
            </Link>
            <Link className="text-soft-sage-hover cursor-pointer flex justify-center items-center">
              <FaLinkedin size={22} />
            </Link>
          </div>
          <p className="text-soft-sage-hover font-medium">
            Follow us for daily recipe inspiration, cooking tips, and delicious
            ideas!
          </p>
        </div>
      </div>
      <div className="border-t border-borders pt-4 flex gap-3 flex-wrap justify-between items-center">
        <p className="text-soft-sage-hover font-medium">
          &copy; {new Date().getFullYear()} Recipe Explorer
        </p>
        <p className="text-soft-sage-hover font-medium">
          Made with ♥ for food lovers
        </p>
      </div>
    </footer>
  );
};

export default Footer;
