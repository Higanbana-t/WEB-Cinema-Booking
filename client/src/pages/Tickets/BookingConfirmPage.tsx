import { useAppSelector } from '../../store/hooks';

export const BookingConfirmPage = () => {
  const { showtimeId, movieTitle, selectedSeats } = useAppSelector(
    (state) => state.booking
  );

  // TODO (TV3):
  // 1. Kiểm tra nếu chưa có showtimeId hoặc selectedSeats rỗng thì điều hướng về trang chủ hoặc trang chọn ghế
  // 2. Nhập & kiểm tra mã giảm giá qua POST /api/coupons/validate, dispatch applyCoupon(...)
  // 3. Gọi POST /api/bookings để xác nhận đặt vé; nếu lỗi 409 (ghế đã bị đặt), thông báo rõ và cho quay lại chọn ghế
  // 4. Khi đặt thành công: dispatch clearBooking() và điều hướng sang /my-tickets

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Xác nhận đặt vé &amp; Thanh toán (Placeholder — TV3)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Suất chiếu Redux: <code>{showtimeId ?? 'Chưa chọn'}</code> — Phim:{' '}
        <code>{movieTitle || 'Chưa có'}</code> — Số ghế: <code>{selectedSeats.length}</code>
      </p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV3): Áp mã giảm giá, gọi <code>POST /api/bookings</code> và xử lý lỗi 409 trùng ghế.
      </p>
    </div>
  );
};
