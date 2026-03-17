import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  return (
    <div className="flex gap-4">
      <input
        className="border p-2 w-80 rounded"
        placeholder="Search by country (e.g. India, USA, Brazil)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        className="bg-blue-600 text-white px-4 rounded"
        onClick={() => navigate(`/country/${query}`)}
      >
        Search
      </button>
    </div>
  );
}