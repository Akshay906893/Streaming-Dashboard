'use client';
import { Movie } from '@/types/movie';
import Image from 'next/image';
import Link from 'next/link';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-2 text-white">{categoryTitle}</h2>

      {movies.length === 0 ? (
        <p className="text-gray-400">No movies available right now.</p>
      ) : (
        <div className="flex overflow-x-scroll space-x-4 scrollbar-hide">
          {movies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`} className="min-w-[150px]">
              <Image
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                width={150}
                height={225}
                className="rounded-lg hover:scale-105 transition-transform"
              />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
