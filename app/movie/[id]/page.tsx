import { fetchMovieDetails } from '@/lib/tmdb';
import Image from 'next/image';

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const movie = await fetchMovieDetails(params.id);

  return (
    <div className="px-4 py-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-white">{movie.title}</h1>
      <div className="relative w-full h-[500px] mb-6">
        <Image
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          fill
          priority
          className="object-cover rounded-lg"
        />
      </div>
      <p className="text-white text-lg">{movie.overview}</p>
      <p className="text-gray-400 mt-4">Release Date: {movie.release_date}</p>
      <p className="text-gray-400">Rating: {movie.vote_average}/10</p>
    </div>
  );
}
