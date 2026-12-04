import { Link } from 'react-router-dom';
import { Clock, Star } from 'lucide-react';
import type { IMovie } from '../../types';
import { Badge } from './Badge';

interface MovieCardProps {
  movie: IMovie;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  // TODO (TV1): Hoàn thiện giao diện thẻ phim (hiển thị thể loại, hiệu ứng hover, nút đặt vé nhanh)
  const isNowShowing = movie.status === 'now_showing';

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <Link to={`/movies/${movie._id}`} className="block aspect-[2/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Badge variant={isNowShowing ? 'success' : 'warning'}>
              {isNowShowing ? 'Đang chiếu' : 'Sắp chiếu'}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-500">
              <Star className="h-3.5 w-3.5 fill-current" />
              {movie.rating.toFixed(1)}
            </span>
          </div>
          <h3 className="line-clamp-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            {movie.title}
          </h3>
          <p className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {movie.duration} phút
          </p>
        </div>

        <Link
          to={`/movies/${movie._id}`}
          className="inline-flex items-center justify-center rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-700"
        >
          Xem chi tiết
        </Link>
      </div>
    </article>
  );
};
