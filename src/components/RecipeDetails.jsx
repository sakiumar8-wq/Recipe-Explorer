import { ArrowLeft, LoaderIcon, Utensils, WifiOff } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { BiCategory } from "react-icons/bi";
import { TbWorld } from "react-icons/tb";
import { Link, useParams } from "react-router-dom";
import RecipeIngredients, { RecipeInstructions } from "./RecipeIngredients";
import RecipeVideo from "./RecipeVideo";
import FavoritesContext from "../context/FavoritesContext";
import { LiaHeart } from "react-icons/lia";
import { FaHeart } from "react-icons/fa";
import { LuLayoutGrid } from "react-icons/lu";
import ErrorState from "./ErrorState";
import EmptyState from "./EmptyState";

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  const { favorites, addToFavorites } = useContext(FavoritesContext);

  const isFavorite = favorites.some(
    (fav) => fav.idMeal === recipeDetails?.idMeal,
  );

  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchRecipeDetails = async () => {
      const recipeUrl = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
      try {
        setRecipeDetails(null);
        setIsLoading(true);
        setError(null);
        const response = await fetch(recipeUrl);
        if (response.ok) {
          const data = await response.json();
          setRecipeDetails(data.meals?.[0] ?? null);
        } else {
          setError("something went wrong failed to fetch recipes!");
        }
      } catch (error) {
        setError(error.message);
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipeDetails();
  }, [id, retryCount]);
  return (
    <>
      {isLoading ? (
        <div className="h-130 flex justify-center flex-col gap-1 items-center">
          <LoaderIcon size={28} className="animate-spin text-primary-accent" />
          <p className="animate-pulse text-primary-accent ">Loading</p>
        </div>
      ) : error ? (
        <ErrorState
          errorType="Couldn't load this recipe"
          message={error}
          icon={<WifiOff size={40} />}
          onRetry={() => setRetryCount((prevCount) => prevCount + 1)}
        />
      ) : recipeDetails === null ? (
        <EmptyState
          image="/No Recipes Found Illustration.png"
          title="No recipes found!"
          description="We couldn't find any recipes at the moment. Try again later."
        />
      ) : (
        <div className="min-h-screen bg-main-background max-w-300 p-6 mx-auto flex flex-col gap-6">
          <Link
            to={"/explore"}
            className="w-fit rounded-3xl border-2 text-primary-accent font-semibold border-primary-accent px-4 py-1.5 flex gap-2 items-center justify-center bg-cards-and-inputs cursor-pointer hover:bg-main-background "
          >
            <ArrowLeft /> <span>Back to Recipes</span>
          </Link>

          <div className="border border-borders shadow-sm grid md:grid-cols-2 gap-4 rounded-[20px] bg-cards-and-inputs">
            <img
              src={recipeDetails?.strMealThumb}
              alt={recipeDetails?.strMeal}
              className="w-full h-87.5 rounded-[20px] object-cover self-center justify-center"
            />
            <div className="flex flex-col gap-3 p-5  ">
              <p className="bg-secondary-surfaces font-medium text-primary-accent flex gap-2  items-center w-fit px-4 py-1.5 rounded-2xl">
                <Utensils size={16} /> {recipeDetails?.strCategory}
              </p>
              <h1 className="text-heading-text font-bold text-2xl pb-3 border-b-2 border-primary-accent">
                {recipeDetails?.strMeal}
              </h1>
              <div className="flex justify-between gap-5 items-center ">
                <div className="flex flex-col w-full  items-center justify-center pr-4 border-r-2 border-primary-accent">
                  <LuLayoutGrid size={26} className="text-primary-accent " />
                  <p className="font-medium text-sm text-primary-accent">
                    Category
                  </p>
                  <h2 className="text-heading-text font-bold text-2xl">
                    {recipeDetails?.strCategory}
                  </h2>
                </div>
                <div className="flex flex-col w-full  items-center justify-center">
                  <TbWorld size={26} className="text-primary-accent " />
                  <p className="font-medium text-sm text-primary-accent">
                    Area
                  </p>
                  <h2 className="text-heading-text font-bold text-2xl">
                    {recipeDetails?.strArea}
                  </h2>
                </div>
              </div>
              <p className="font-medium text-descriptions text-center">
                Explore this delicious{" "}
                {recipeDetails?.strCategory?.toLowerCase()} recipe, packed with
                rich flavors, aromatic spices, and irresistible taste.
              </p>
              <button
                onClick={() => addToFavorites(recipeDetails)}
                className="self-center bg-primary-accent rounded-3xl border-2 text-cards-and-inputs font-semibold border-primary-accent px-4 py-1.5 flex gap-2 items-center justify-center cursor-pointer  hover:bg-[#314034]  transition-colors focus:outline-primary-accent"
              >
                {isFavorite ? (
                  <span className="flex gap-1 items-center">
                    <FaHeart />
                  </span>
                ) : (
                  <span className="flex gap-1 items-center">
                    <LiaHeart />
                  </span>
                )}
                <span>
                  {isFavorite ? "Added to Favorites" : "Add to Favorites"}
                </span>
              </button>
            </div>
          </div>
          <RecipeIngredients recipeDetails={recipeDetails} />
          <RecipeInstructions recipeInstructions={recipeDetails} />
          <RecipeVideo recipeVideo={recipeDetails} />
        </div>
      )}
    </>
  );
};

export default RecipeDetails;
