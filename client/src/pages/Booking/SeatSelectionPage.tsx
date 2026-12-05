import { useParams } from 'react-router-dom';
import './SeatSelectionPage.css';

export const SeatSelectionPage = () => {
  const { showtimeId } = useParams<{ showtimeId: string }>();

  // TODO (TV2):
  // 1. Gọi GET /api/showtimes/:id lấy thông tin suất chiếu, phim, phòng (rows, cols, vipRows, normalPrice, vipPrice) và bookedSeats
  // 2. Dispatch initBookingSession(...) để khởi tạo phiên chọn ghế trong Redux bookingSlice
  // 3. Sinh sơ đồ ghế (SeatMap) theo rows x cols, phân biệt ghế thường / VIP / đã đặt / đang chọn, dùng toggleSeat
  // 4. Dùng useMemo tính tổng tiền ghế đang chọn, dùng useCountdown(300, onExpire) đếm ngược giữ ghế 5 phút
  // 5. Thực hiện polling GET /api/showtimes/:id/seats định kỳ để cập nhật ghế vừa có người đặt
  // 6. Bấm tiếp tục -> useNavigate() sang /booking/confirm

  return (
    <div className="seat-selection-page">
      <h1 className="seat-selection-page__title">
        Chọn ghế suất chiếu (Placeholder — TV2)
      </h1>
      <p className="seat-selection-page__text">
        Showtime ID: <code>{showtimeId}</code>
      </p>
      <p className="seat-selection-page__text">
        TODO (TV2): Vẽ sơ đồ ghế từ dữ liệu phòng, kết nối Redux <code>bookingSlice</code>, <code>useMemo</code> tổng tiền, <code>useCountdown</code> 5 phút và polling ghế.
      </p>
    </div>
  );
};
