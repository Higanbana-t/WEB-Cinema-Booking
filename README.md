# Mini Cinema — Hệ Thống Đặt Vé Xem Phim Trực Tuyến

Bộ khung Monorepo Full-Stack (Starter Template) dành cho nhóm **5 thành viên** phát triển song song theo từng nhánh Git mà không xung đột file.

## 1. Công nghệ sử dụng

- **Backend (`server/`)**: Node.js (ESM `"type": "module"`), Express, Mongoose (MongoDB), JWT, bcryptjs, Zod, CORS.
- **Frontend (`client/`)**: React 19, Vite, TypeScript, Tailwind CSS v4 (hỗ trợ Dark Mode), Redux Toolkit, React Router DOM, Axios, Lucide React, Recharts, `qrcode.react`.

## 2. Cấu trúc thư mục

```text
cinema-booking-app/
├── .gitignore
├── README.md
├── AI_RULES.md
├── server/
│   ├── .env.example
│   ├── .env
│   ├── package.json
│   └── src/
│       ├── config/db.js
│       ├── models/          # 6 Mongoose Models (User, Movie, Room, Showtime, Booking, Coupon)
│       ├── middlewares/     # authMiddleware, validateMiddleware, errorMiddleware
│       ├── controllers/     # Tách riêng theo từng thành viên (TV1..TV5)
│       ├── routes/          # 7 nhóm API routes
│       ├── seed/seedData.js # Script tạo dữ liệu mẫu
│       ├── app.js
│       └── server.js
└── client/
    ├── .env.example
    ├── .env
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── types/index.ts
        ├── api/axiosClient.ts
        ├── context/         # AuthContext, ThemeContext
        ├── store/           # bookingSlice, store, hooks
        ├── hooks/           # useDebounce, useLocalStorage, useCountdown
        ├── components/      # common/* và layout/*
        ├── pages/           # Home, Auth, Booking, Tickets, Profile, Admin
        └── App.tsx
```

## 3. Hướng dẫn cài đặt và chạy dự án

### Yêu cầu môi trường
- Node.js >= 18
- MongoDB đang chạy ở `mongodb://127.0.0.1:27017`

### Terminal 1: Khởi chạy Backend (`server/`)
```bash
cd server
npm install
# Kiểm tra file .env (đã tạo sẵn từ .env.example)
npm run seed   # Nạp dữ liệu mẫu vào MongoDB
npm run dev    # Chạy server tại http://localhost:5000
```

### Terminal 2: Khởi chạy Frontend (`client/`)
```bash
cd client
npm install
# Kiểm tra file .env (VITE_API_URL=http://localhost:5000/api)
npm run dev    # Chạy Vite tại http://localhost:5173
```

### Tài khoản & Mã giảm giá mẫu (sau khi `npm run seed`)
- **Admin**: `admin@cinema.vn` / `123456`
- **User**: `user@cinema.vn` / `123456`
- **Coupon**:
  - `CINEMA10`: Giảm 10%, tối đa 30.000đ
  - `VIP20`: Giảm 20%, tối đa 60.000đ

## 4. Phân công 5 nhánh Git & Bản đồ sở hữu file (FE + BE)

Mỗi thành viên tách nhánh riêng từ `main` và chỉ chỉnh sửa đúng các file thuộc quyền sở hữu của mình:

| Thành viên | Nhánh Git | Backend (`server/src/`) | Frontend (`client/src/`) |
| :--- | :--- | :--- | :--- |
| **TV1** | `feat/core-auth-movies` | `controllers/authController.js`, `controllers/moviePublicController.js` | `components/common/*`, `components/layout/MainLayout.tsx`, `pages/Home/*`, `pages/Auth/*` |
| **TV2** | `feat/detail-seatmap` | `controllers/showtimePublicController.js` | `store/bookingSlice.ts`, `hooks/useCountdown.ts`, `pages/Booking/*` |
| **TV3** | `feat/booking-tickets` | `controllers/bookingController.js`, `controllers/couponPublicController.js`, `controllers/userProfileController.js` | `pages/Tickets/*`, `pages/Profile/*` |
| **TV4** | `feat/admin-operations` | `controllers/movieAdminController.js`, `controllers/roomController.js`, `controllers/showtimeAdminController.js` | `components/layout/AdminLayout.tsx`, `pages/Admin/ManageMoviesPage.tsx`, `pages/Admin/ManageRoomsPage.tsx`, `pages/Admin/ManageShowtimesPage.tsx` |
| **TV5** | `feat/admin-stats-coupons` | `controllers/statsController.js`, `controllers/couponAdminController.js`, `controllers/bookingAdminController.js` | `pages/Admin/DashboardPage.tsx`, `pages/Admin/ManageCouponsPage.tsx`, `pages/Admin/ManageBookingsPage.tsx` |

## 5. Quy trình làm việc Git khuyến nghị
1. Cập nhật `main` mới nhất: `git checkout main && git pull origin main`
2. Tạo nhánh cá nhân: `git checkout -b feat/ten-nhanh-cua-ban`
3. Đọc kỹ `AI_RULES.md` trước khi code hoặc dùng AI hỗ trợ để tuyệt đối không sửa chéo file của thành viên khác.
4. Commit rõ ràng theo từng tính năng, tạo Pull Request về `main` để Tech Lead review trước khi merge.
