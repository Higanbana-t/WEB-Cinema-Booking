import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';

export const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-slate-950">
    <Film className="h-14 w-14 text-rose-600 dark:text-rose-400" />
    <h1 className="mt-4 text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
      404
    </h1>
    <p className="mt-2 text-lg font-medium text-slate-700 dark:text-slate-300">
      Không tìm thấy trang bạn yêu cầu
    </p>
    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
      Đường dẫn có thể đã bị thay đổi hoặc không còn tồn tại.
    </p>
    <Link
      to="/"
      className="mt-6 rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rose-700"
    >
      Quay về trang chủ
    </Link>
  </div>
);
