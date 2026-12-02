import { Link } from "react-router-dom";
import { ArrowUpRight, Heart } from "lucide-react";
import { LuLayoutGrid } from "react-icons/lu";
import { TbWorld } from "react-icons/tb";
import { useContext } from "react";
import FavoritesContext from "../context/FavoritesContext";
import { FaHeart } from "react-icons/fa6";
import { LiaHeart } from "react-icons/lia";

const ExploreRecipeCard = ({
  idMeal,
  strMeal,
  strMealThumb,
  strCategory,
  strArea,
}) => {
  const { favorites, addToFavorites } = useContext(FavoritesContext);

  const isFavorite = favorites.some((fav) => fav?.idMeal === idMeal);
  const recipe = {
    idMeal,
    strMeal,
    strMealThumb,
    strCategory,
    strArea,
  };
  return (
    <article className="relative flex flex-col  border border-borders rounded-[20px] bg-cards-and-inputs hover:-translate-y-0.5 transition-transform duration-700">
      <button
        onClick={(e) => {
          e.stopPropagation();
          addToFavorites(recipe);
        }}
        aria-label="Favourites"
        className="absolute top-3 right-3 z-10 flex items-center justify-center shadow-sm
          w-10 h-10 rounded-full bg-main-background border border-borders
          text-primary-accent hover:bg-soft-sage-hover transition-colors duration-500"
      >
        {isFavorite ? (
          <FaHeart size={19} />
        ) : (
          <LiaHeart size={19} className="text-primary-accent" />
        )}
      </button>
      <Link to={`/recipes/${idMeal}`}>
        <img
          src={strMealThumb}
          alt={strMeal}
          className="w-full h-55 object-cover rounded-tl-[20px] rounded-tr-[20px]"
        />
        <div className="flex px-3 py-5 flex-col gap-1.5">
          <div className="flex gap-1 items-center">
            <p className="flex gap-1.5 items-center text-sm font-medium text-descriptions ">
              <LuLayoutGrid size={14} className="text-primary-accent" />
              {strCategory}
            </p>

            {strArea && <span className="text-heading-text">•</span>}
            {strArea && (
              <p className="flex gap-1.5 items-center text-sm font-medium text-descriptions ">
                <TbWorld size={14} className="text-primary-accent" />
                {strArea && strArea}
              </p>
            )}
          </div>
          <h3 className="text-heading-text text-2xl max-sm:text-xl font-serif font-bold">
            {strMeal}
          </h3>
          <span className="flex gap-1 font-medium items-center text-lg text-primary-accent underline uppercase">
            Discover recipe <ArrowUpRight />
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ExploreRecipeCard;
