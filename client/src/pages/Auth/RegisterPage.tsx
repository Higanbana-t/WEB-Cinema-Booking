import { Link } from 'react-router-dom';

export const RegisterPage = () => {
  // TODO (TV1):
  // 1. Tạo form đăng ký (name, email, password, confirmPassword) bằng component Input & Button
  // 2. Validate mật khẩu khớp và độ dài tối thiểu
  // 3. Gọi hàm register({ name, email, password }) từ useAuth() và điều hướng về '/'

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-dashed border-slate-300 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Đăng ký tài khoản (Placeholder — TV1)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV1): Xây dựng form đăng ký, validate đầu vào và gọi <code>register()</code> từ <code>AuthContext</code>.
      </p>
      <Link
        to="/login"
        className="mt-4 inline-block text-sm font-medium text-rose-600 hover:underline dark:text-rose-400"
      >
        Quay lại trang đăng nhập
      </Link>
    </div>
  );
};
