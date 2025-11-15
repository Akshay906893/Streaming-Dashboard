import Header from '@/components/Header';
import { fetchPopularMovies } from '@/lib/tmdb';
import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';

export default async function HomePage() {
  const movies = await fetchPopularMovies();
  if (!movies || movies.length === 0) {
    return (
      <main className="pt-20 px-4">
        <Header />
        <div className="py-20 text-center text-zinc-600">No movies available right now.</div>
      </main>
    );
  }

  const heroMovie = movies[0];
  const restMovies = movies.slice(1);

  return (
    <main className="pt-20 px-4">
      <Header />
      <HeroBanner movie={heroMovie} />
      <MovieRow movies={restMovies.slice(0, 10)} categoryTitle="Trending Now" />
      <MovieRow movies={restMovies.slice(10, 20)} categoryTitle="Top Picks" />
      <MovieRow movies={restMovies.slice(20, 30)} categoryTitle="New Releases" />
    </main>
  );
}
