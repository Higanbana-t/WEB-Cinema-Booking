# AI_RULES.md — Quy Chuẩn Làm Việc Cho Nhóm 5 Thành Viên

Tài liệu này dùng làm ngữ cảnh bắt buộc cho AI coding assistant của cả **5 thành viên** nhằm đảm bảo **không sửa chéo file**, **không xung đột Git**, và **giữ nguyên hợp đồng API/State dùng chung**.

---

## 1. Nguyên tắc phân quyền sửa file (Tuyệt đối tuân thủ)

### Các file NỀN TẢNG DÙNG CHUNG (CẤM tự ý sửa trên nhánh tính năng)
Nếu cần thay đổi các file dưới đây, phải thống nhất toàn nhóm và thực hiện trên PR riêng:
- `server/src/models/*`
- `server/src/middlewares/*`
- `server/src/routes/*`
- `server/src/app.js`, `server/src/server.js`, `server/src/config/db.js`, `server/src/seed/seedData.js`
- `client/src/types/index.ts`
- `client/src/api/axiosClient.ts`
- `client/src/context/*`
- `client/src/store/store.ts`, `client/src/store/hooks.ts`
- `client/src/hooks/useDebounce.ts`, `client/src/hooks/useLocalStorage.ts`
- `client/src/components/layout/ProtectedRoute.tsx`
- `client/src/App.tsx`

### Bản đồ sở hữu file (FE + BE) theo 5 thành viên

1. **TV1 — Nhánh `feat/core-auth-movies`**
   - **BE**: `server/src/controllers/authController.js`, `server/src/controllers/moviePublicController.js`
   - **FE**: `client/src/components/common/*`, `client/src/components/layout/MainLayout.tsx`, `client/src/pages/Home/*`, `client/src/pages/Auth/*`
2. **TV2 — Nhánh `feat/detail-seatmap`**
   - **BE**: `server/src/controllers/showtimePublicController.js`
   - **FE**: `client/src/store/bookingSlice.ts`, `client/src/hooks/useCountdown.ts`, `client/src/pages/Booking/*`
3. **TV3 — Nhánh `feat/booking-tickets`**
   - **BE**: `server/src/controllers/bookingController.js`, `server/src/controllers/couponPublicController.js`, `server/src/controllers/userProfileController.js`
   - **FE**: `client/src/pages/Tickets/*`, `client/src/pages/Profile/*`
4. **TV4 — Nhánh `feat/admin-operations`**
   - **BE**: `server/src/controllers/movieAdminController.js`, `server/src/controllers/roomController.js`, `server/src/controllers/showtimeAdminController.js`
   - **FE**: `client/src/components/layout/AdminLayout.tsx`, `client/src/pages/Admin/ManageMoviesPage.tsx`, `client/src/pages/Admin/ManageRoomsPage.tsx`, `client/src/pages/Admin/ManageShowtimesPage.tsx`
5. **TV5 — Nhánh `feat/admin-stats-coupons`**
   - **BE**: `server/src/controllers/statsController.js`, `server/src/controllers/couponAdminController.js`, `server/src/controllers/bookingAdminController.js`
   - **FE**: `client/src/pages/Admin/DashboardPage.tsx`, `client/src/pages/Admin/ManageCouponsPage.tsx`, `client/src/pages/Admin/ManageBookingsPage.tsx`

---

## 2. Hợp đồng MongoDB Models (`server/src/models/`)

1. **User**: `{ name, email (unique, lowercase), password (select: false), role: 'user' | 'admin', timestamps }`
2. **Movie**: `{ title, slug (unique), description, genres: [String], duration (Number, phút), releaseDate (Date), status: 'now_showing' | 'coming_soon', posterUrl, trailerUrl, rating (Number), timestamps }`
3. **Room**: `{ name (unique), rows (Number), cols (Number), vipRows: [String], normalPrice (Number), vipPrice (Number), timestamps }`
4. **Showtime**: `{ movieId (ref Movie), roomId (ref Room), startTime (Date), endTime (Date), bookedSeats: [String], timestamps }`
5. **Booking**: `{ bookingCode (unique), userId (ref User), showtimeId (ref Showtime), seats: [{ code, type: 'normal' | 'vip', price }], couponCode, discountAmount, totalPrice, status: 'confirmed' | 'cancelled', timestamps }`
6. **Coupon**: `{ code (unique, uppercase), discountPercent, maxDiscount, expiresAt (Date), isActive (Boolean), timestamps }`

---

## 3. Hợp đồng API Backend (`/api/*`)

- **Format Response thành công**:
  ```json
  { "success": true, "message": "...", "data": ... }
  ```
- **Format Response lỗi** (`errorMiddleware.js`):
  ```json
  { "success": false, "message": "...", "errors": [{ "field": "...", "message": "..." }] }
  ```
- **Auth & Profile (`/api/auth`)**:
  - `POST /api/auth/register` -> `201` `{ token, user }` *(đã hoàn thiện)*
  - `POST /api/auth/login` -> `200` `{ token, user }` *(đã hoàn thiện)*
  - `GET /api/auth/me` (`verifyToken`) -> `200` `user` *(đã hoàn thiện)*
  - `PUT /api/auth/profile` (`verifyToken` — TV3 `userProfileController.updateProfile`)
  - `PATCH /api/auth/password` (`verifyToken` — TV3 `userProfileController.changePassword`)
- **Movies (`/api/movies`)**:
  - `GET /` (Public — TV1 `moviePublicController.getMovies`: lọc `$regex`, `$in`, `status`, ngày chiếu, phân trang)
  - `GET /:id` (Public — TV2 `showtimePublicController.getMovieDetail`: chi tiết phim kèm suất chiếu sắp tới)
  - `POST /`, `PUT /:id`, `DELETE /:id` (`verifyToken`, `requireAdmin` — TV4 `movieAdminController`)
- **Rooms (`/api/rooms`)**:
  - `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id` (`verifyToken`, `requireAdmin` — TV4 `roomController`)
- **Showtimes (`/api/showtimes`)**:
  - `GET /?movieId=...` (Public — TV2 `showtimePublicController.getShowtimes`)
  - `GET /:id` (Public — TV2 `showtimePublicController.getShowtimeById`, populate `movieId`, `roomId`)
  - `GET /:id/seats` (Public — TV2 `showtimePublicController.getShowtimeSeats`, trả nhanh `bookedSeats` cho polling)
  - `POST /`, `DELETE /:id` (`verifyToken`, `requireAdmin` — TV4 `showtimeAdminController`: chặn chồng giờ trả 409, chặn xóa suất đã có vé)
- **Bookings (`/api/bookings`)**:
  - `GET /admin` (`verifyToken`, `requireAdmin` — TV5 `bookingAdminController.getAllBookingsAdmin`: lọc `bookingCode`, `status`, phân trang)
  - `POST /` (`verifyToken` — TV3 `bookingController.createBooking`: chặn trùng ghế nguyên tử `409` bằng `findOneAndUpdate` `$nin`)
  - `GET /my` (`verifyToken` — TV3 `bookingController.getMyBookings`)
  - `PATCH /:id/cancel` (`verifyToken` — TV3 `bookingController.cancelBooking`: kiểm tra trước giờ chiếu 2 tiếng và `$pull` nhả ghế)
- **Coupons (`/api/coupons`)**:
  - `POST /validate` (`verifyToken` — TV3 `couponPublicController.validateCoupon`)
  - `GET /`, `POST /`, `PUT /:id`, `DELETE /:id` (`verifyToken`, `requireAdmin` — TV5 `couponAdminController`)
- **Stats (`/api/stats`)**:
  - `GET /revenue` (`verifyToken`, `requireAdmin` — TV5 `statsController.getRevenueStats`: Aggregation Pipeline `$group` theo phim và theo ngày)

---

## 4. Hợp đồng Frontend State, Context & Hooks

- **Axios & Token**:
  - Dùng `axiosClient` từ `client/src/api/axiosClient.ts`.
  - Token lưu trong `localStorage` với key `cinema_token` (`TOKEN_STORAGE_KEY`).
  - Lỗi chuẩn hóa là `NormalizedApiError` có `.message`, `.status`, `.errors`, `.response`.
- **Context API**:
  - `useAuth()` (`client/src/context/AuthContext.tsx`): `{ user, token, loading, login, register, logout }`
  - `useTheme()` (`client/src/context/ThemeContext.tsx`): `{ theme, toggleTheme, setTheme }`
- **Redux Toolkit (`client/src/store/`)**:
  - Dùng `useAppDispatch()` và `useAppSelector()` từ `client/src/store/hooks.ts`.
  - Slice `booking` (`bookingSlice.ts`) gồm state: `{ showtimeId, movieTitle, roomName, startTime, selectedSeats, coupon }`.
  - Actions: `initBookingSession`, `toggleSeat` *(tối đa `MAX_SEATS_PER_BOOKING = 8` ghế)*, `applyCoupon`, `clearBooking`.
- **Custom Hooks (`client/src/hooks/`)**:
  - `useDebounce(value, delay)`
  - `useLocalStorage(key, initialValue)`
  - `useCountdown(initialSeconds, onExpire)` -> `{ secondsLeft, formattedTime, isExpired, isRunning, start, pause, reset }`

---

## 5. Quy chuẩn code bắt buộc

1. **ES6+ hoàn toàn**: không dùng `var`, dùng `const`/`let`, arrow function, destructuring, spread/rest, `async/await`.
2. **Không mutate state trực tiếp** trong React hoặc Redux.
3. **Ngôn ngữ**:
   - Tên file, biến, hàm, interface, endpoint API: **Tiếng Anh**.
   - Văn bản hiển thị trên giao diện người dùng (UI) và thông báo lỗi trả về cho người dùng: **Tiếng Việt**.
