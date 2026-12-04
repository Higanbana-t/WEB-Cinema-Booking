export const ManageRoomsPage = () => {
  // TODO (TV4):
  // 1. Hiển thị bảng danh sách phòng chiếu từ GET /api/rooms
  // 2. Form / Modal thêm & sửa phòng (rows, cols, vipRows, normalPrice, vipPrice)
  // 3. Xóa phòng chiếu (DELETE /api/rooms/:id)

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Quản lý phòng chiếu (Placeholder — TV4)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV4): Xây dựng bảng phòng chiếu và CRUD qua API <code>/api/rooms</code>.
      </p>
    </div>
  );
};
