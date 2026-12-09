import { createContext, useContext, useReducer } from "react";

const FavoritesContext = createContext(null);

// reducer: gets the current list and an action, returns the new list
function favoritesReducer(state, action) {
  switch (action.type) {
    case "ADD_FAVORITE":
      // don't add the same meal twice
      if (state.some((meal) => meal.idMeal === action.meal.idMeal))
        return state;
      return [action.meal, ...state];
    case "REMOVE_FAVORITE":
      return state.filter((meal) => meal.idMeal !== action.id);
    default:
      return state;
  }
}

// Favorites are kept in memory only (no database), so they reset when the app closes
export function FavoritesProvider({ children }) {
  const [favorites, dispatch] = useReducer(favoritesReducer, []);

  const isFavorite = (id) => favorites.some((meal) => meal.idMeal === id);

  const toggleFavorite = (meal) => {
    if (isFavorite(meal.idMeal)) {
      dispatch({ type: "REMOVE_FAVORITE", id: meal.idMeal });
    } else {
      // only keep what the cards need
      const { idMeal, strMeal, strMealThumb, strCategory, strArea } = meal;
      dispatch({
        type: "ADD_FAVORITE",
        meal: { idMeal, strMeal, strMealThumb, strCategory, strArea },
      });
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

// small hook so any screen can just call useFavorites()
export function useFavorites() {
  return useContext(FavoritesContext);
}
