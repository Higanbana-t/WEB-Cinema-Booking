import './MyTicketsPage.css';

export const MyTicketsPage = () => {
  // TODO (TV3):
  // 1. Gọi GET /api/bookings/my hiển thị danh sách vé đã đặt của người dùng hiện tại
  // 2. Hiển thị mã QR cho mỗi vé bằng thư viện qrcode.react (QRCodeSVG) từ bookingCode
  // 3. Nút hủy vé gọi PATCH /api/bookings/:id/cancel (chỉ cho phép hủy trước giờ chiếu ít nhất 2 tiếng)

  return (
    <div className="my-tickets-page">
      <h1 className="my-tickets-page__title">
        Vé của tôi (Placeholder — TV3)
      </h1>
      <p className="my-tickets-page__text">
        TODO (TV3): Tải danh sách vé từ <code>/api/bookings/my</code>, hiển thị mã QR bằng <code>qrcode.react</code> và xử lý hủy vé trước 2 tiếng.
      </p>
    </div>
  );
};
