import { useSearchParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const query = params.get("query") || "";
  const { data, loading, error } = useFetch<{ meals: any[] }>(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {data?.meals?.map(meal => (
        <Link key={meal.idMeal} to={`/recipe/${meal.idMeal}`} className="border p-4 rounded shadow">
          <img src={meal.strMealThumb} alt={meal.strMeal} />
          <h2 className="mt-2 text-center">{meal.strMeal}</h2>
        </Link>
      )) || <p>No results found.</p>}
    </div>
  );
}
