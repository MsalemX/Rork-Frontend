import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Store,
  Megaphone,
  Percent,
  Ticket,
  UserCog,
  ClipboardList,
  Database,
  Palette,
  FileText,
  Globe,
  Paintbrush,
  Wallet,
  Users2,
  BarChart3,
  Bell,
  Settings,
  HeadphonesIcon,
  ChevronDown,
  Menu,
  X,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Mail,
  MessageSquare,
  CreditCard,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import api from '@/services/api';

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
  children?: NavItem[];
}

const mainNavItems: NavItem[] = [
  { label: 'الرئيسية', icon: LayoutDashboard, href: '/dashboard' },
  { 
    label: 'المنتجات', 
    icon: Package, 
    href: '/products',
    children: [
      { label: 'جميع المنتجات', icon: Package, href: '/products' },
      { label: 'الفئات', icon: Layers, href: '/categories' },
    ]
  },
  { label: 'الطلبات', icon: ShoppingCart, href: '/orders' },
  { label: 'العملاء', icon: Users, href: '/customers' },
];

const advancedNavItems: NavItem[] = [
  // Marketing features removed
  { label: 'الكوبونات', icon: Ticket, href: '/coupons' },
  { label: 'الاشتراك', icon: CreditCard, href: '/subscriptions' },
];

const customizationNavItems: NavItem[] = [
  { label: 'تخصيص المتجر', icon: Palette, href: '/store-customization' },
];


export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { adminUser, adminLogout } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [recentNotifications, setRecentNotifications] = useState<any[]>([]);

  const fetchNotifications = async () => {
    try {
      const res = await api.notifications.getAll();
      if (res.success) {
        setRecentNotifications(res.data?.slice(0, 5) || []);
        setUnreadCount(res.unreadCount || 0);
      }
    } catch (error) {
      console.error('Failed to fetch notifications', error);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 120000);
    return () => clearInterval(interval);
  }, []);

  // Remove any role-based filtration since this is exclusively merchant layout now
  const filteredMainNavItems = mainNavItems;
  const filteredAdvancedItems = advancedNavItems;

  const otherNavItems: NavItem[] = [
    { label: 'التقارير', icon: BarChart3, href: '/reports' },
    { 
      label: 'الإشعارات', 
      icon: Bell, 
      href: '/notifications',
      badge: unreadCount > 0 ? unreadCount : undefined
    },
    { label: 'الإعدادات', icon: Settings, href: '/settings' },
    { label: 'الدعم', icon: HeadphonesIcon, href: '/support' },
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
              ? 'bg-[#0d9488] text-white' 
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
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#0d9488] to-[#14b8a6] rounded-lg flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>
              {sidebarOpen && (
                <span className="font-bold text-lg text-gray-900 dark:text-white">
                  Rork Store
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
            {/* Main Navigation */}
            <nav className="space-y-1">
              {filteredMainNavItems.map(item => renderNavItem(item))}
            </nav>

            {/* Advanced Features */}
            {sidebarOpen && (
              <div>
                <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  ميزات متقدمة
                </p>
                <nav className="space-y-1">
                  {filteredAdvancedItems.map(item => renderNavItem(item))}
                </nav>
              </div>
            )}

            {/* Customization */}
            {sidebarOpen && (
              <div>
                <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  تخصيص المتجر
                </p>
                <nav className="space-y-1">
                  {customizationNavItems.map(item => renderNavItem(item))}
                </nav>
              </div>
            )}

            {/* Other */}
            {sidebarOpen && (
              <div>
                <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  أخرى
                </p>
                <nav className="space-y-1">
                  {otherNavItems.map(item => renderNavItem(item))}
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
                        {adminUser?.name || 'مستخدم'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {adminUser?.role === 'admin' ? 'مدير' : 'تاجر'}
                      </p>
                    </div>
                  )}
                  {sidebarOpen && <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>حسابي</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/settings')}>
                  <Settings className="w-4 h-4 ml-2" />
                  الإعدادات
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/profile')}>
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
                  <Link to="/notifications" className="text-xs text-[#0d9488]">
                    عرض الكل
                  </Link>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {recentNotifications.map(notification => (
                  <DropdownMenuItem key={notification.id} className="flex flex-col items-start py-2">
                    <p className="font-medium text-sm">{notification.title}</p>
                    <p className="text-xs text-gray-500">{notification.message}</p>
                  </DropdownMenuItem>
                ))}
                {recentNotifications.length === 0 && (
                  <div className="py-4 text-center text-sm text-gray-500">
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
