import { useState } from "react";
import { Search } from "lucide-react"; // ícono moderno opcional

export default function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl max-w-3xl mx-auto mt-8 p-4 flex items-center space-x-3 transition-all duration-300">
      <Search className="text-green-600 dark:text-green-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Buscar productos, medicamentos, ofertas..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-transparent outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
      />
      <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        Buscar
      </button>
    </div>
  );
}

