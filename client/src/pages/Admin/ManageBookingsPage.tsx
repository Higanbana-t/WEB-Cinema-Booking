export const ManageBookingsPage = () => {
  // TODO (TV5): bảng tra cứu đơn đặt vé theo mã bookingCode và trạng thái (GET /api/bookings/admin)

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Quản lý đơn đặt vé (Placeholder — TV5)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV5): bảng tra cứu đơn đặt vé theo mã <code>bookingCode</code> và trạng thái qua{' '}
        <code>GET /api/bookings/admin</code>.
      </p>
    </div>
  );
};
