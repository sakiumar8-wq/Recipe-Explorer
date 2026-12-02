import { useContext } from "react";
import FavoritesContext from "../context/FavoritesContext";
import RecipesCards from "./RecipesCards";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { MdOutlineExplore } from "react-icons/md";

export const FavSection = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <>
      {favorites?.length === 0 ? (
        <div className="max-w-300 mx-auto bg-main-background pt-10 pb-8 min-h-[80%] flex flex-col gap-6 items-center justify-center">
          <img
            src="/favorites-empty-illustration.svg"
            alt="empty favorites"
            className="w-72 mx-auto"
          />
          <div className="flex flex-col gap-3 items-center justify-center p-5">
            <h2 className="text-primary-accent text-2xl font-bold  flex gap-1.5 items-center">
              No favorites yet!
            </h2>
            <p className="font-medium text-primary-accent ">
              Start exploring recipes and save your favorite dishes.
            </p>
            <Link
              to="/"
              className="flex gap-1 items-center justify-center px-4 py-2 bg-primary-accent rounded-3xl text-xl text-white font-semibold cursor-pointer "
            >
              <MdOutlineExplore size={26} /> <span>Explore Recipes →</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-main-background max-w-300 mx-auto p-4 min-h-screen">
          <div className="pb-6 border-b-2 border-borders flex  justify-between gap-8 items-center">
            <div className="flex flex-col gap-1 ">
              <h1 className="text-primary-accent text-3xl max-sm:text-2xl font-bold flex gap-1.5 items-center justify-start">
                <span>My Favorites</span> <Heart className="mt-1.5" />
              </h1>
              <p className="font-medium text-primary-accent ">
                Your personal collection of delicious recipes
              </p>
            </div>
            <p className="text-nowrap text-sm  flex items-center gap-1.5 w-fit px-6 py-2 rounded-3xl bg-soft-sage-hover text-primary-accent font-bold">
              <span className="text-xl text-heading-text pr-3 border-r border-primary-accent">
                {favorites.length}
              </span>{" "}
              Saved
            </p>
          </div>
          <h2 className="text-heading-text font-semibold text-xl mt-4">
            Your saved recipes
          </h2>

          <div className="w-full mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {favorites.map((fav) => (
              <RecipesCards key={fav?.idMeal} {...fav} />
            ))}
          </div>
        </div>
      )}
    </>
  );
};
