import React from "react";

export default function MovieModal({ movie, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-80 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white max-w-4xl w-full rounded-3xl shadow-2xl overflow-hidden border border-white/10 animate-fadeIn">
        <div className="relative">
          <img
            src={movie.posterUrl}
            alt={movie.nameRu}
            className="w-full h-96 object-cover object-top"
          />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-black bg-opacity-50 backdrop-blur-md hover:bg-opacity-70 rounded-full flex items-center justify-center transition-all group"
          >
            <svg className="w-6 h-6 text-white group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            {movie.nameEn ?? movie.nameRu}
          </h2>
            <a href={movie.webUrl}>Watch</a>
          <p className="text-gray-400 text-lg mb-6">{movie.year}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <p className="text-white font-semibold">
                  {movie.genres.map((g) => g.genre).join(", ")}
                </p>
              </div>

              {movie.filmLength && (
                <div className="flex items-center gap-3">
                  <p className="text-white font-semibold">{movie.filmLength} minutes</p>
                </div>
              )}
            </div>

            <div className="flex justify-end items-center">
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-2">Rating</p>
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl">
                  <span className="text-4xl font-bold text-white">
                    {movie.rating || "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {movie.description && (
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-purple-300 mb-2">Overview</h3>
              <p className="text-gray-300">{movie.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
