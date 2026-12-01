import { Suspense } from "react";

type Movie = {
  id: number;
  title: string;
  language: string;
  genre: string;
  duration: number;
  rating: number;
};

async function MovieList() {
  const backendUrl = process.env.BACKEND_URL || "http://localhost:8080";

  let movies: Movie[];

  try {
    const response = await fetch(`${backendUrl}/api/movies`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    movies = await response.json();
  } catch {
    return (
      <p className="text-red-400">
        Unable to connect to Spring Boot. Please check your backend server.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
        >
          <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-gradient-to-br from-purple-900 to-zinc-950 text-5xl">
            🎬
          </div>

          <h2 className="text-xl font-bold">{movie.title}</h2>

          <p className="mt-2 text-zinc-400">
            {movie.language} | {movie.genre}
          </p>

          <p className="mt-2 text-zinc-400">{movie.duration} minutes</p>

          <p className="mt-2 text-yellow-400">★ {movie.rating}/10</p>

          <button
            disabled
            className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold opacity-70"
          >
            Booking Coming Soon
          </button>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <nav className="flex items-center justify-between border-b border-zinc-800 px-8 py-5">
        <h1 className="text-3xl font-bold text-red-500">LightShow</h1>

        <span className="text-zinc-400">Hyderabad</span>
      </nav>

      <section className="bg-gradient-to-r from-red-950 to-zinc-950 px-8 py-16">
        <h1 className="text-4xl font-bold md:text-6xl">
          Your Movie. Your Moment.
        </h1>

        <p className="mt-4 text-lg text-zinc-300">
          Discover movies and experience cinema with LightShow.
        </p>
      </section>

      <section className="p-8">
        <h2 className="mb-8 text-3xl font-bold">Recommended Movies</h2>

        <Suspense fallback={<p>Loading movies...</p>}>
          <MovieList />
        </Suspense>
      </section>
    </main>
  );
}
