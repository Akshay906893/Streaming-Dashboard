import { Movie } from '@/types/movie';
import Image from 'next/image';

export default function HeroBanner({ movie }: { movie: Movie | null }) {
  if (!movie) {
    return (
      <div className="h-[60vh] flex items-center justify-center bg-black text-white text-xl">
        No featured movie available right now.
      </div>
    );
  }

  return (
    <div className="relative w-full h-[60vh] mb-8">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute bottom-0 bg-gradient-to-t from-black to-transparent p-6">
        <h1 className="text-4xl font-bold text-white">{movie.title}</h1>
        <p className="text-white mt-2 max-w-xl">{movie.overview}</p>
      </div>
    </div>
  );
}
