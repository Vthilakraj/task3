export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  rating: number;
  genre: string[];
  year: number;
  trailerUrl: string | null;
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "Inception",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: 8.8,
    genre: ["Action", "Sci-Fi", "Thriller"],
    year: 2010,
    trailerUrl: "https://www.youtube.com/watch?v=YoHD9XEInc0",
  },
  {
    id: "2",
    title: "The Dark Knight",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 9.0,
    genre: ["Action", "Crime", "Drama"],
    year: 2008,
    trailerUrl: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
  },
  {
    id: "3",
    title: "Interstellar",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.6,
    genre: ["Adventure", "Drama", "Sci-Fi"],
    year: 2014,
    trailerUrl: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
  },
  {
    id: "4",
    title: "The Matrix",
    description:
      "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    rating: 8.7,
    genre: ["Action", "Sci-Fi"],
    year: 1999,
    trailerUrl: "https://www.youtube.com/watch?v=vKQi3bBA1y8",
  },
  {
    id: "5",
    title: "Mystery Film",
    description:
      "A mysterious film with no available trailer. Sometimes great films remain hidden in the shadows.",
    posterUrl: "https://image.tmdb.org/t/p/w500/placeholder.jpg",
    rating: 7.5,
    genre: ["Mystery", "Drama"],
    year: 2023,
    trailerUrl: null,
  },
];

export function getMovieById(id: string): Movie | undefined {
  return movies.find((m) => m.id === id);
}
