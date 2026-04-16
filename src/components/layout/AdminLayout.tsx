import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Store,
  Users,
  Settings,
  Headphones,
  ChevronDown,
  Menu,
  X,
  LogOut,
  ChevronRight,
  ClipboardList,
  Shield,
  CreditCard,
  UserCog,
  Bell,
  Database,
  Percent
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
// import { notifications } from '@/data/mockData'; // Removed mock data

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
  children?: NavItem[];
}

// Nav items defined outside for simple items, dynamic items moved inside
const adminNavItems: NavItem[] = [
  { label: 'رئيسية المنصة', icon: LayoutDashboard, href: '/admin/dashboard' },
  { label: 'المتاجر', icon: Store, href: '/admin/stores' },
  { label: 'المستخدمين', icon: Users, href: '/admin/users' },
  { label: 'الباقات والاشتراكات', icon: CreditCard, href: '/admin/subscriptions' },
  { label: 'الدعم الفني', icon: Headphones, href: '/admin/support' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { adminUser, adminLogout } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationsList, setNotificationsList] = useState<any[]>([]);

  const fetchNotifications = async () => {
    try {
      const res = await api.notifications.getAll();
      if (res.success) {
        setNotificationsList(res.data || []);
        setUnreadCount(res.unreadCount || 0);
      }
    } catch (error) {
      console.error('Failed to fetch notifications', error);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Refresh every 2 minutes
    const interval = setInterval(fetchNotifications, 120000);
    return () => clearInterval(interval);
  }, []);

  const platformNavItems: NavItem[] = [
    { 
      label: 'الإشعارات', 
      icon: Bell, 
      href: '/admin/notifications', 
      badge: unreadCount > 0 ? unreadCount : undefined 
    },
    { label: 'إعدادات المنصة', icon: Settings, href: '/admin/settings' },
  ];

  const toggleExpand = (label: string) => {
    setExpandedItems(prev => 
      prev.includes(label) 
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  const handleLogout = () => {
    adminLogout();
    navigate('/auth');
  };

  const isActive = (href: string) => {
    return location.pathname === href || location.pathname.startsWith(href + '/');
  };

  const renderNavItem = (item: NavItem, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.label);
    const active = isActive(item.href);

    return (
      <div key={item.label}>
        <Link
          to={item.href}
          onClick={(e) => {
            if (hasChildren) {
              e.preventDefault();
              toggleExpand(item.label);
            }
          }}
          className={`
            flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
            ${active 
              ? 'bg-[#1e40af] text-white' 
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }
            ${depth > 0 ? 'mr-4 text-sm' : ''}
          `}
        >
          <item.icon className={`w-5 h-5 ${active ? 'text-white' : ''}`} />
          <span className="flex-1">{item.label}</span>
          {item.badge !== undefined && item.badge > 0 && (
            <Badge className="bg-red-500 text-white text-xs">
              {item.badge}
            </Badge>
          )}
          {hasChildren && (
            <ChevronDown 
              className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
            />
          )}
        </Link>
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children.map(child => renderNavItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" dir="rtl">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed top-0 right-0 h-full bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800
          transition-all duration-300 z-50 overflow-hidden
          ${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'}
        `}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
            <Link to="/admin/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#1e40af] to-[#3b82f6] rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              {sidebarOpen && (
                <span className="font-bold text-lg text-gray-900 dark:text-white">
                  Admin Panel
                </span>
              )}
            </Link>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
            <nav className="space-y-1">
              {adminNavItems.map(item => renderNavItem(item))}
            </nav>

            {sidebarOpen && (
              <div>
                <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  إدارة المنصة
                </p>
                <nav className="space-y-1">
                  {platformNavItems.map(item => renderNavItem(item))}
                </nav>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <img 
                    src={adminUser?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${adminUser?.name}`} 
                    alt={adminUser?.name}
                    className="w-10 h-10 rounded-full bg-gray-200"
                  />
                  {sidebarOpen && (
                    <div className="flex-1 text-right">
                      <p className="font-medium text-sm text-gray-900 dark:text-white">
                        {adminUser?.name || 'مدير المنصة'}
                      </p>
                      <p className="text-xs text-gray-500">
                        المدير العام
                      </p>
                    </div>
                  )}
                  {sidebarOpen && <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>حسابي</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/admin/settings')}>
                  <Settings className="w-4 h-4 ml-2" />
                  إعدادات المنصة
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/admin/profile')}>
                  <UserCog className="w-4 h-4 ml-2" />
                  الملف الشخصي
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 ml-2" />
                  تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className={`
          transition-all duration-300 min-h-screen
          ${sidebarOpen ? 'mr-64' : 'mr-0 lg:mr-20'}
        `}
      >
        {/* Header */}
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              {sidebarOpen ? <ChevronRight className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>الإشعارات</span>
                  <Link to="/admin/notifications" className="text-xs text-[#1e40af]">
                    عرض الكل
                  </Link>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notificationsList.length > 0 ? (
                  notificationsList.slice(0, 5).map(notification => (
                    <DropdownMenuItem key={notification.id} className="flex flex-col items-start py-2">
                      <p className={`font-medium text-sm ${!notification.isRead ? 'text-blue-600' : ''}`}>
                        {notification.title}
                      </p>
                      <p className="text-xs text-gray-500 line-clamp-1">{notification.message}</p>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-gray-400">
                    لا توجد إشعارات جديدة
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
