import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

export default function CategoryPage() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const { data, loading, error } = useFetch<{ meals: any[] }>(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {data?.meals.map(meal => (
        <Link
          key={meal.idMeal}
          to={`/recipe/${meal.idMeal}`}
          className="border p-4 rounded shadow hover:bg-gray-100"
        >
          <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded" />
          <h2 className="mt-2 text-center font-semibold">{meal.strMeal}</h2>
        </Link>
      ))}
    </div>
  );
}
