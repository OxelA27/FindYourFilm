import React, { useState, useEffect } from "react";
import MovieModal from "./components/MovieModal.js";
import MovieCards from "./components/MovieCards.js";
// import "../src/filmSearch.css";

const API_KEY = "f07389a0-46d9-4ca5-bf27-f3af1bd99ea7";
const API_URL_POPULAR = "https://kinopoiskapiunofficial.tech/api/v2.2/films/top?type=TOP_100_POPULAR_FILMS&page=1";
const API_URL_SEARCH = "https://kinopoiskapiunofficial.tech/api/v2.1/films/search-by-keyword?keyword=";
const API_URL_DETAILS = "https://kinopoiskapiunofficial.tech/api/v2.2/films/";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchMovies(API_URL_POPULAR); }, []);

  const fetchMovies = async (url) => {
  setLoading(true);
  try {
    const resp = await fetch(url, { headers: { "X-API-KEY": API_KEY } });
    const data = await resp.json();
    setMovies(data.films || []);
  } catch (error) {
    console.error("Error fetching movies:", error);
    setMovies([]);
  } finally {
    setLoading(false);
  }
};

  const fetchMovieDetails = async (id) => {
    const resp = await fetch(API_URL_DETAILS + id, { headers: { "X-API-KEY": API_KEY } });
    const data = await resp.json();
    setSelectedMovie(data);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) fetchMovies(API_URL_SEARCH + searchQuery);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">

      {/* Search bar */}
      <header className="p-6 flex justify-between max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          FindYourFilm
        </h1>

        <div className="flex gap-3">
          <input
            className="px-4 py-2 bg-white/10 rounded-xl text-white outline-none"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="px-6 py-3 bg-purple-600 rounded-xl" onClick={handleSearch}>
            Search
          </button>
        </div>
      </header>

      {/* Movie Grid */}
      <main className="max-w-6xl mx-auto p-6">
        {loading ? (
          <div className="text-center text-lg">Loading...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-8">
            {movies?.map((m, i) => (
           <MovieCards key={m.filmId} movie={m} index={i} onSelect={fetchMovieDetails} />
          ))}

          </div>
        )}
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}

export default App;
