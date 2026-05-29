import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { movies, getMovieById } from "@/data/movies";
import TrailerEmbed from "@/components/TrailerEmbed";

export function generateStaticParams() {
  return movies.map((movie) => ({ id: movie.id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: PageProps) {
  const { id } = await params;
  const movie = getMovieById(id);

  if (!movie) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-red-500 tracking-wide hover:text-red-400 transition">
          CineVault
        </Link>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-6 inline-flex items-center gap-1 transition">
          ← Back to movies
        </Link>

        <div className="flex flex-col md:flex-row gap-8 mt-4">
          <div className="flex-shrink-0 w-full md:w-64">
            <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-800 shadow-2xl">
              <Image
                src={movie.posterUrl}
                alt={movie.title}
                fill
                className="object-cover"
                loading="lazy"
                unoptimized
              />
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white">{movie.title}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
              <span>{movie.year}</span>
              <span className="text-yellow-400 font-semibold">★ {movie.rating}</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {movie.genre.map((g) => (
                <span key={g} className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-xs font-medium">
                  {g}
                </span>
              ))}
            </div>
            <p className="mt-5 text-gray-300 leading-relaxed">{movie.description}</p>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-gray-100 mb-4">Trailer</h2>
          <TrailerEmbed trailerUrl={movie.trailerUrl} />
        </section>
      </div>
    </main>
  );
}
