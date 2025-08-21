import { useFavorites } from "../context/FavoritesContext";
import { useFetch } from "../hooks/useFetch";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return <p className="p-6 text-center">No favorites yet. Go add some!</p>;
  }

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {favorites.map(id => {
        const { data } = useFetch<{ meals: any[] }>(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const meal = data?.meals?.[0];
        return (
          meal && (
            <Link key={id} to={`/recipe/${id}`} className="border p-4 rounded shadow">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <h2 className="mt-2 text-center">{meal.strMeal}</h2>
            </Link>
          )
        );
      })}
    </div>
  );
}
