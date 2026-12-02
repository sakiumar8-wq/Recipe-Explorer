import { LoaderIcon, Search, Utensils, WifiOff } from "lucide-react";
import CTA from "./CTA";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RecipesCards from "./RecipesCards";
import CTABanner from "./CTABanner";
import ErrorState from "./ErrorState";
import EmptyState from "./EmptyState";
const Categories = [
  "All Recipes",
  "Chicken",
  "Seafood",
  "Pasta",
  "Dessert",
  "Vegetarian",
];

export const Hero = () => {
  const [activeCat, setActiveCat] = useState("All Recipes");
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchRecipesData = async () => {
      const url =
        activeCat === "All Recipes"
          ? "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
          : `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(activeCat)}`;

      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setRecipes(data.meals ?? []);
        } else {
          setError("something went wrong failed to fetch recipes!");
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRecipesData();
  }, [activeCat, retryCount]);

  const filteredRecipes = recipes;

  return (
    <section className="min-h-screen bg-main-background max-w-300 mx-auto px-6  py-18 ">
      <div className="grid md:grid-cols-2 gap-10 justify-center ">
        <div className="flex flex-col gap-2 h-auto justify-center">
          <p className="text-[12px] uppercase tracking-widest text-small-labels font-semibold">
            DISCOVER YOUR NEXT FAVOURITE
          </p>
          <h1 className="text-3xl lg:text-5xl text-heading-text my-3">
            Discover recipes. Create moments.
          </h1>
          <p className="text-descriptions mb-2">
            Explore delicious recipes, discover new flavours, and bring
            something special to your table.
          </p>
          <div className="my-3 flex gap-3 bg-white rounded-lg py-1.5 px-3 justify-center items-center border border-borders">
            <Search size={26} className="text-descriptions cursor-pointer" />
            <input
              className="text-heading-text w-full py-1.5 border-none focus:outline-none"
              type="text"
              placeholder="Search your favourite recipe..."
            />
          </div>
          <CTA text={"Explore Recipes  →"} />
          <div className="mt-3 flex gap-3">
            <Utensils className="text-small-labels " />
            <p className="text-descriptions">
              Discover something delicious today
            </p>
          </div>
        </div>
        <div className="h-auto flex justify-center w-full rounded-[20px] border border-borders">
          <img
            src="Hero.jpg"
            alt="hero img"
            className=" h-auto w-full object-cover rounded-[20px] cursor-pointer hover:scale-101 hover:transition-transform duration-500"
          />
        </div>
      </div>
      <div className="mt-4 w-full flex flex-col gap-3 max-md:overflow-x-hidden">
        <h2 className="text-heading-text text-2xl font-semibold">
          Explore by Category
        </h2>
        <p className="text-descriptions ">
          Find something delicious for every craving.
        </p>
        <div className="flex gap-5 items-center mt-2 max-md:overflow-x-auto scrollbar-none">
          {Categories.map((catBtn) => (
            <button
              aria-pressed={activeCat === catBtn ? "true" : "false"}
              key={catBtn}
              onClick={() => setActiveCat(catBtn)}
              className={`shrink-0 px-5 rounded-3xl text-nowrap py-2.5  cursor-pointer text-heading-text border border-borders  ${activeCat === catBtn ? "bg-primary-accent text-white font-semibold focus-visible:outline-primary-accent" : "bg-cards-and-inputs hover:bg-main-background focus-visible:outline-primary-accent"}`}
            >
              {catBtn}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-1.5">
          <h2 className="text-heading-text  text-2xl font-semibold">
            Featured Recipes
          </h2>
          <div className="w-full flex  gap-10 justify-between items-center">
            <p className="text-descriptions">Handpicked dishes worth trying.</p>
            <Link
              to={"/explore"}
              className="text-nowrap text-primary-accent font-semibold"
            >
              View all →
            </Link>
          </div>
        </div>
        <div>
          {isLoading ? (
            <div className="h-125 flex justify-center flex-col gap-1 items-center">
              <LoaderIcon
                size={28}
                className="animate-spin text-primary-accent"
              />
              <p className="animate-pulse text-primary-accent ">Loading</p>
            </div>
          ) : error ? (
            <ErrorState
              icon={<WifiOff size={40} />}
              message={error}
              errorType="Something went wrong"
              onRetry={() => setRetryCount((previous) => previous + 1)}
            />
          ) : filteredRecipes.length === 0 ? (
            <EmptyState
              image="/No Recipes Found Illustration.png"
              title="No recipes found!"
              description="We couldn't find any recipes at the moment. Try again later."
            />
          ) : (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredRecipes.map((recipe) => (
                <RecipesCards
                  key={recipe.idMeal}
                  {...recipe}
                  activeCat={activeCat}
                />
              ))}
            </div>
          )}
        </div>

        <CTABanner />
      </div>
    </section>
  );
};
