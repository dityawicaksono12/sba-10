import { useFetch } from "../hooks/useFetch";
import { Link } from "react-router-dom";

export default function HomePage() {
  const { data, loading, error } = useFetch<{ categories: any[] }>(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {data?.categories.map(cat => (
        <Link
          key={cat.idCategory}
          to={`/category/${cat.strCategory}`}
          className="border p-4 rounded shadow hover:bg-gray-100"
        >
          <img src={cat.strCategoryThumb} alt={cat.strCategory} className="w-full rounded" />
          <h2 className="mt-2 text-center font-semibold">{cat.strCategory}</h2>
        </Link>
      ))}
    </div>
  );
}
