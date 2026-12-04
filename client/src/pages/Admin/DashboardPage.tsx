export const DashboardPage = () => {
  // TODO (TV5): 4 thẻ KPI, lọc khoảng ngày, 2 biểu đồ Recharts doanh thu theo phim & theo ngày (GET /api/stats/revenue)

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Tổng quan &amp; Thống kê doanh thu (Placeholder — TV5)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV5): 4 thẻ KPI, lọc khoảng ngày, 2 biểu đồ Recharts doanh thu theo phim &amp; theo ngày qua{' '}
        <code>GET /api/stats/revenue</code>.
      </p>
    </div>
  );
};
