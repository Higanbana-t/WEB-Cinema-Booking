import './ProfilePage.css';

export const ProfilePage = () => {
  // TODO (TV3): xem/sửa thông tin cá nhân, đổi mật khẩu (PUT /api/auth/profile, PATCH /api/auth/password)

  return (
    <div className="profile-page">
      <h1 className="profile-page__title">
        Hồ sơ cá nhân (Placeholder — TV3)
      </h1>
      <p className="profile-page__text">
        TODO (TV3): xem/sửa thông tin cá nhân, đổi mật khẩu qua{' '}
        <code>PUT /api/auth/profile</code> và <code>PATCH /api/auth/password</code>.
      </p>
    </div>
  );
};
