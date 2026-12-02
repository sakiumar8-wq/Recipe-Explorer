import { createContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export default FavoritesContext;

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites =
        JSON.parse(localStorage.getItem("favorites")) || [];
      return savedFavorites;
    } catch (error) {
      console.log(error.message);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (error) {
      console.log(error.message);
    }
  }, [favorites]);

  const addToFavorites = (newRecipe) => {
    setFavorites((prevFavorites) => {
      const alreadyExists = prevFavorites.some(
        (fav) => fav?.idMeal === newRecipe?.idMeal,
      );

      if (alreadyExists) {
        return prevFavorites.filter((fav) => fav?.idMeal !== newRecipe?.idMeal);
      } else {
        return [...prevFavorites, newRecipe];
      }
    });
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};
