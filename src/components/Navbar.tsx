import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?query=${query}`);
  };

  return (
    <nav className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </div>
      <form onSubmit={handleSubmit} className="flex">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search recipes..."
          className="px-2 py-1 rounded text-white"
        />
        <button className="ml-2 px-4 py-1 bg-blue-500 rounded">Search</button>
      </form>
    </nav>
  );
}
