import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { User, Package, MapPin, Heart, Settings, LogOut } from 'lucide-react';
import { useUserStore } from '../stores/userStore';

export const ProfilePage = () => {
  const location = useLocation();
  const { user, isLoggedIn, logout } = useUserStore();

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  const menuItems = [
    { icon: User, label: '个人资料', path: '/profile' },
    { icon: Package, label: '我的订单', path: '/profile/orders' },
    { icon: MapPin, label: '收货地址', path: '/profile/addresses' },
    { icon: Heart, label: '我的收藏', path: '/profile/favorites' },
    { icon: Settings, label: '账号设置', path: '/profile/settings' },
  ];

  return (
    <div className="min-h-screen pt-20 bg-secondary/20">
      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              {/* User Info */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                    <span className="text-2xl text-white font-medium">
                      {user?.name[0]}
                    </span>
                  </div>
                )}
                <div>
                  <h3 className="font-medium text-primary">{user?.name}</h3>
                  <p className="text-sm text-muted">{user?.email}</p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? 'bg-accent text-white'
                        : 'text-primary hover:bg-secondary'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Logout */}
              <button
                onClick={logout}
                className="flex items-center gap-3 w-full px-4 py-3 mt-6 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                退出登录
              </button>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
