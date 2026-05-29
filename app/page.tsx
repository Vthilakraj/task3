import Link from "next/link";
import Image from "next/image";
import { movies } from "@/data/movies";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
        <h1 className="text-2xl font-bold text-red-500 tracking-wide">CineVault</h1>
        <p className="text-gray-400 text-sm mt-1">Discover great movies</p>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-xl font-semibold text-gray-100 mb-6">Featured Movies</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {movies.map((movie) => (
            <Link
              key={movie.id}
              href={`/movies/${movie.id}`}
              className="group block rounded-lg overflow-hidden bg-gray-900 hover:ring-2 hover:ring-red-500 transition"
            >
              <div className="relative aspect-[2/3] bg-gray-800">
                <Image
                  src={movie.posterUrl}
                  alt={movie.title}
                  fill
                  className="object-cover group-hover:opacity-90 transition"
                  loading="lazy"
                  unoptimized
                />
                <div className="absolute top-2 right-2 bg-black/70 text-yellow-400 text-xs font-bold px-2 py-1 rounded">
                  ★ {movie.rating}
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold text-white leading-tight line-clamp-2">
                  {movie.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">{movie.year}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {movie.genre.slice(0, 2).map((g) => (
                    <span
                      key={g}
                      className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
