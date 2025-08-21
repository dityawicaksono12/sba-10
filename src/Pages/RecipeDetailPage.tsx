import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeDetailPage() {
  const { recipeId } = useParams<{ recipeId: string }>();
  const { data, loading, error } = useFetch<{ meals: any[] }>(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
  );

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const meal = data?.meals[0];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded" />
      <h1 className="text-3xl font-bold mt-4">{meal.strMeal}</h1>
      <p className="mt-2">{meal.strInstructions}</p>
      <button
        onClick={() =>
          isFavorite(meal.idMeal) ? removeFavorite(meal.idMeal) : addFavorite(meal.idMeal)
        }
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        {isFavorite(meal.idMeal) ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}
