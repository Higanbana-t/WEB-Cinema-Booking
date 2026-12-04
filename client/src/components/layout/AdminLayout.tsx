import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarClock,
  ClipboardList,
  DoorOpen,
  Film,
  LayoutDashboard,
  LogOut,
  Moon,
  Sun,
  Tag,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../common/Button';

const sidebarLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-rose-600 text-white'
      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
  }`;

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center justify-between px-2">
          <Link to="/admin" className="text-lg font-bold text-rose-600 dark:text-rose-400">
            Mini Cinema Admin
          </Link>
        </div>

        <nav aria-label="Menu quản trị" className="flex-1 space-y-1">
          <NavLink to="/admin" end className={sidebarLinkClass}>
            <LayoutDashboard className="h-4 w-4" />
            Tổng quan
          </NavLink>
          <NavLink to="/admin/movies" className={sidebarLinkClass}>
            <Film className="h-4 w-4" />
            Phim
          </NavLink>
          <NavLink to="/admin/rooms" className={sidebarLinkClass}>
            <DoorOpen className="h-4 w-4" />
            Phòng chiếu
          </NavLink>
          <NavLink to="/admin/showtimes" className={sidebarLinkClass}>
            <CalendarClock className="h-4 w-4" />
            Suất chiếu
          </NavLink>
          <NavLink to="/admin/coupons" className={sidebarLinkClass}>
            <Tag className="h-4 w-4" />
            Mã giảm giá
          </NavLink>
          <NavLink to="/admin/bookings" className={sidebarLinkClass}>
            <ClipboardList className="h-4 w-4" />
            Đơn đặt vé
          </NavLink>
        </nav>

        <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang người dùng
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Xin chào quản trị viên, <strong className="font-semibold">{user?.name}</strong>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Chuyển đổi giao diện Sáng/Tối"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4" />
              Đăng xuất
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
