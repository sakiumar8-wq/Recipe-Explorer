import { Cake, LoaderIcon, Search, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";
import { GiChickenOven } from "react-icons/gi";
import { LuFish, LuLayoutGrid, LuLeaf } from "react-icons/lu";
import { MdRamenDining } from "react-icons/md";
import ExploreRecipeCard from "./ExploreRecipeCard";
import ErrorState from "./ErrorState";
import EmptyState from "./EmptyState";

const recipesCategories = [
  { name: "All Recipes" },
  { name: "Chicken", icon: <GiChickenOven /> },
  { name: "Seafood", icon: <LuFish /> },
  { name: "Pasta", icon: <MdRamenDining /> },
  { name: "Dessert", icon: <Cake /> },
  { name: "Vegetarian", icon: <LuLeaf /> },
];
const categoryNames = recipesCategories
  .filter((cat) => cat.name !== "All Recipes")
  .map((category) => category.name);

export const ExpoleSection = () => {
  const [activeRecipe, setActiveRecipe] = useState("All Recipes");
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  function handleSearch(e) {
    setSearchTerm(e.target.value);
    setVisibleCount(12);
  }
  const filteredRecipes = [...recipes].filter((recipe) =>
    recipe?.strMeal.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const visibleRecipes = filteredRecipes.slice(0, visibleCount);
  function handleLoadMore() {
    console.log("Current visible count:", visibleCount);
    setVisibleCount((prevCount) => prevCount + 12);
  }

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setIsLoading(true);
        setError(null);

        let flattenedRecipes = [];

        if (activeRecipe === "All Recipes") {
          const requests = categoryNames.map((category) =>
            fetch(
              `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
            ).then((response) => {
              if (!response.ok) {
                throw new Error("failed to fetch something went wrong!");
              }
              return response.json();
            }),
          );

          const results = await Promise.all(requests);

          const recipeLengthes = results.map(
            (recipe) => (recipe.meals ?? []).length,
          );
          const isMaxLength = Math.max(...recipeLengthes);
          let mixedCategories = [];
          for (let i = 0; i < isMaxLength; i++) {
            for (let j = 0; j < results.length; j++) {
              if ((results[j].meals ?? [])[i]) {
                mixedCategories.push({
                  ...(results[j].meals ?? [])[i],
                  strCategory: categoryNames[j],
                });
              }
            }
          }

          flattenedRecipes = mixedCategories;
        } else {
          const requests = await fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${activeRecipe}`,
          );

          if (!requests.ok) {
            throw new Error("failed to fetch something went wrong!");
          }
          const response = await requests.json();
          flattenedRecipes = (response.meals ?? []).map((recipe) => {
            return { ...recipe, strCategory: activeRecipe };
          });
        }
        setRecipes(flattenedRecipes);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRecipes();
  }, [activeRecipe, retryCount]);

  return (
    <section className="min-h-screen bg-main-background max-w-300 mx-auto p-6 ">
      <h1 className="text-4xl max-sm:text-2xl font-Font font-bold text-heading-text">
        Find your next favorite meal
      </h1>
      <p className="font-medium text-descriptions">
        Discover delicious recipes from around the world.
      </p>
      <div className="mt-5 w-full flex gap-3 justify-between items-center bg-white border border-borders rounded-2xl shadow-md px-4">
        <Search className="h-6 w-6 text-heading-text cursor-pointer" />
        <input
          onChange={handleSearch}
          value={searchTerm}
          type="text"
          placeholder="Search recipe..."
          className="w-full px-2 py-2 outline-none"
        />
      </div>
      <div className="mt-5 flex gap-2 items-center">
        <LuLayoutGrid size={20} className="text-primary-accent" />
        <h2 className="text-heading-text font-bold ">Browse Categories</h2>
      </div>
      <div className="mt-4 flex gap-5 items-center max-lg:overflow-x-auto scrollbar-none">
        {recipesCategories.map((cat) => (
          <button
            aria-pressed={activeRecipe === cat.name ? "true" : "false"}
            key={cat.name}
            onClick={() => {
              setActiveRecipe(cat.name);
              setVisibleCount(12);
              setSearchTerm("");
            }}
            className={`flex gap-2 items-center justify-center shrink-0 px-5 rounded-3xl text-nowrap py-2.5  cursor-pointer text-heading-text border border-borders  ${activeRecipe === cat.name ? "bg-primary-accent text-white font-semibold focus-visible:outline-primary-accent" : "bg-cards-and-inputs hover:bg-main-background focus-visible:outline-primary-accent"}`}
          >
            {cat?.icon} {cat.name}
          </button>
        ))}
      </div>
      <div className="flex justify-between items-center gap-4">
        <h2 className="mt-4 text-heading-text font-medium text-2xl">
          {activeRecipe}
        </h2>
        <span className="font-medium text-descriptions text-sm">
          Showing {visibleRecipes.length} recipes
        </span>
      </div>
      {isLoading ? (
        <div className="h-125 flex justify-center flex-col gap-1 items-center">
          <LoaderIcon size={28} className="animate-spin text-primary-accent" />
          <p className="animate-pulse text-primary-accent ">Loading</p>
        </div>
      ) : error ? (
        <ErrorState
          icon={<WifiOff size={40} />}
          message={error}
          errorType="Oops! Something went wrong"
          onRetry={() => setRetryCount((previous) => previous + 1)}
        />
      ) : recipes.length === 0 ? (
        <p className="text-md font-medium text-primary-accent">
          No recipes found!
        </p>
      ) : (
        <div>
          {recipes.length === 0 ? (
            <EmptyState
              image="/No Recipes Found Illustration.png"
              title="No recipes found!"
              description="We couldn't find any recipes at the moment. Try again later."
            />
          ) : searchTerm.trim() && filteredRecipes.length === 0 ? (
            <EmptyState
              image="/Magnifying Glass Chef Hat Search.png"
              title="No matching recipes"
              description={`We couldn't find any recipes matching "${searchTerm}". Try a different keyword.`}
            />
          ) : (
            <div className="my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-5">
              {visibleRecipes.map((recipe) => (
                <ExploreRecipeCard key={recipe.idMeal} {...recipe} />
              ))}
            </div>
          )}
          <div className="flex justify-end my-8  ">
            {visibleRecipes.length < filteredRecipes.length && (
              <button
                onClick={handleLoadMore}
                className="w-fit self-end cursor-pointer py-2.5 px-5 bg-primary-accent text-center rounded-xl text-white font-semibold  hover:bg-[#314034] text-sm transition-colors focus:outline-primary-accent"
              >
                Load more
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
