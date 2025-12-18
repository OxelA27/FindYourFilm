import React from "react";

export default function MovieCards({ movie, onSelect, index }) {
  return (
    <div
      key={movie.filmId}
      className="relative cursor-pointer group"
      onClick={() => onSelect(movie.filmId)}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="relative h-[320px] rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-2 group-hover:z-10">
        <img
          src={movie.posterUrlPreview}
          alt={movie.nameEn}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-black/90 transition-opacity" />

        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity shimmer animate-shimmer" />

        {movie.rating && (
          <div className="absolute top-3 right-3 flex flex-col items-center gap-1">
            <div
              className={`rounded-full w-12 h-12 flex justify-center items-center backdrop-blur-md bg-black bg-opacity-60 text-white text-sm font-bold border-2 shadow-lg ${
                movie.rating >= 7
                  ? "border-green-400 shadow-green-500/50"
                  : movie.rating > 5
                  ? "border-yellow-400 shadow-yellow-500/50"
                  : "border-red-400 shadow-red-500/50"
              }`}
            >
              {movie.rating}
            </div>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform">
          <div className="bg-gradient-to-r from-purple-900 to-pink-900 bg-opacity-90 backdrop-blur-sm rounded-xl p-3 border border-white border-opacity-20">
            <div className="text-sm text-white font-bold line-clamp-2 mb-1">
              {movie.nameEn ?? movie.nameRu}
            </div>
            <div className="text-xs text-purple-200 line-clamp-1">
              {movie.genres.map((g) => g.genre).join(" • ")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
