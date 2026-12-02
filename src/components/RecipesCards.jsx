import { useContext } from "react";
import { Link } from "react-router-dom";
import FavoritesContext from "../context/FavoritesContext";
import { FaHeart } from "react-icons/fa6";
import { LiaHeart } from "react-icons/lia";

const RecipesCards = ({
  idMeal,
  strMeal,
  strMealThumb,
  strArea,
  activeCat,
  strCategory,
}) => {
  const { favorites, addToFavorites } = useContext(FavoritesContext);
  const isSaved = favorites.some((fav) => fav?.idMeal === idMeal);
  const recipe = {
    idMeal,
    strMeal,
    strMealThumb,
    strArea,
    strCategory: strCategory || activeCat,
  };
  return (
    <div className="flex flex-col  border border-borders rounded-[20px] bg-cards-and-inputs hover:-translate-y-0.5 transition-transform duration-700">
      <Link to={`/recipes/${idMeal}`}>
        <img
          src={strMealThumb}
          alt={strMeal}
          className="h-70 w-full rounded-[20px] border object-cover border-borders cursor-pointer "
        />
      </Link>
      <div className="p-3 flex flex-col gap-1.5 justify-center rounded-[20px]">
        <Link to={`/recipes/${idMeal}`}>
          <h3 className="text-heading-text font-semibold">{strMeal}</h3>
        </Link>
        <p className="text-sm text-descriptions">
          <span className="font-medium text-md text-main-background bg-primary-accent rounded-2xl py-0.5 px-1.5">
            {activeCat ? activeCat : strCategory}
          </span>{" "}
          {activeCat && strArea ? "-" : ""} {strArea}
        </p>
        <button
          onClick={() => addToFavorites(recipe)}
          className="flex self-end  items-center gap-1 text-sm text-primary-accent font-semibold cursor-pointer"
        >
          {isSaved ? (
            <span className="flex gap-1 items-center">
              <FaHeart className="text-primary-accent" /> Saved
            </span>
          ) : (
            <span className="flex gap-1 items-center">
              <LiaHeart /> Save
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default RecipesCards;
