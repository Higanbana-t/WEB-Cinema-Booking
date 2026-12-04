import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { useAuth } from '../../context/AuthContext';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // TODO (TV1): Hoàn thiện giao diện đăng nhập & validate form chi tiết ở phía client

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const loggedInUser = await login({ email, password });
      if (loggedInUser.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const fillQuickAccount = (presetEmail: string, presetPassword: string) => {
    setEmail(presetEmail);
    setPassword(presetPassword);
    setError(null);
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Đăng nhập</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Đăng nhập để đặt vé và xem lịch sử vé của bạn.
      </p>

      <div className="mt-4 rounded-lg bg-slate-100 p-3 dark:bg-slate-800">
        <p className="mb-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          Điền nhanh tài khoản mẫu (dành cho nhóm dev test API):
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fillQuickAccount('user@cinema.vn', '123456')}
          >
            User mẫu
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => fillQuickAccount('admin@cinema.vn', '123456')}
          >
            Admin mẫu
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="user@cinema.vn"
          required
        />
        <Input
          label="Mật khẩu"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••"
          required
        />

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400">
            {error}
          </p>
        )}

        <Button type="submit" isLoading={submitting} className="w-full">
          Đăng nhập
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-400">
        Chưa có tài khoản?{' '}
        <Link to="/register" className="font-medium text-rose-600 hover:underline dark:text-rose-400">
          Đăng ký ngay
        </Link>
      </p>
    </div>
  );
};
