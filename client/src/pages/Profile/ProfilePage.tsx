export const ProfilePage = () => {
  // TODO (TV3): xem/sửa thông tin cá nhân, đổi mật khẩu (PUT /api/auth/profile, PATCH /api/auth/password)

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Hồ sơ cá nhân (Placeholder — TV3)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV3): xem/sửa thông tin cá nhân, đổi mật khẩu qua{' '}
        <code>PUT /api/auth/profile</code> và <code>PATCH /api/auth/password</code>.
      </p>
    </div>
  );
};
