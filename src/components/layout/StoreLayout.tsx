import React, { useState } from 'react';
import { Link, Outlet, useParams, useNavigate, NavLink } from 'react-router-dom';
import { 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Search, 
  MapPin, 
  Phone, 
  Mail,
  Loader2,
  LogOut,
  ChevronDown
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
import { StoreProvider, useStore } from '@/contexts/StoreContext';
import { useAuth } from '@/contexts/AuthContext';

function StoreLayoutInner() {
  const { store, loading, cartCount, cartTotal } = useStore();
  const { customerUser, customerLogout, isCustomerAuthenticated } = useAuth();
  const { slug } = useParams<{ slug: string }>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">المتجر غير موجود</h1>
        <p className="text-gray-500 mb-6">عذراً، لم نتمكن من العثور على المتجر الذي تبحث عنه.</p>
        <Link to="/">
          <Button variant="outline">العودة للرئيسية</Button>
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    customerLogout();
    navigate(`/store/${slug}`);
  };

  let parsedSettings: any = {};
  if (store?.settings) {
    try {
      parsedSettings = typeof store.settings === 'string' ? JSON.parse(store.settings) : store.settings;
    } catch(e) {}
  }
  
  const primaryColor = parsedSettings?.primaryColor || '#2563eb';
  const secondaryColor = parsedSettings?.secondaryColor || '#f59e0b';
  const font = parsedSettings?.font || 'cairo';

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
      '0, 0, 0';
  };

  const themeStyle = { 
    '--theme-primary': primaryColor, 
    '--theme-primary-rgb': hexToRgb(primaryColor),
    '--theme-secondary': secondaryColor, 
    '--theme-secondary-rgb': hexToRgb(secondaryColor),
    fontFamily: `"${font}", sans-serif`
  } as React.CSSProperties;

  const fontNameForGoogle = font.split(' ').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join('+');
  const googleFontUrl = `https://fonts.googleapis.com/css2?family=${fontNameForGoogle}:wght@300;400;500;600;700;800;900&display=swap`;

  return (
    <div style={themeStyle} className="min-h-screen flex flex-col bg-white dark:bg-gray-950 transition-colors" dir="rtl">
      <style>
        {`@import url('${googleFontUrl}');`}
      </style>
      
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo & Name */}
          <Link to={`/store/${slug}`} className="flex items-center gap-3 shrink-0">
            {store.logo ? (
              <img src={store.logo} alt={store.name} className="w-10 h-10 rounded-lg object-contain bg-white shrink-0" />
            ) : (
              <div className="w-10 h-10 bg-[var(--theme-primary)] rounded-lg flex items-center justify-center text-white font-bold shrink-0 shadow-sm">
                {store.name?.[0]}
              </div>
            )}
            <span className="font-bold text-xl text-gray-900 dark:text-white hidden sm:block">
              {store.name}
            </span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-8 mx-auto">
            <NavLink 
              to={`/store/${slug}`} 
              end
              className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-[var(--theme-primary)]' : 'text-gray-600 dark:text-gray-300 hover:text-[var(--theme-primary)]'}`}
            >
              الرئيسية
            </NavLink>
            <NavLink 
              to={`/store/${slug}/products`} 
              className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-[var(--theme-primary)]' : 'text-gray-600 dark:text-gray-300 hover:text-[var(--theme-primary)]'}`}
            >
              المنتجات
            </NavLink>
            <NavLink 
              to={`/store/${slug}/about`} 
              className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-[var(--theme-primary)]' : 'text-gray-600 dark:text-gray-300 hover:text-[var(--theme-primary)]'}`}
            >
              عن المتجر
            </NavLink>
            <NavLink 
              to={`/store/${slug}/contact`} 
              className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-[var(--theme-primary)]' : 'text-gray-600 dark:text-gray-300 hover:text-[var(--theme-primary)]'}`}
            >
              تواصل معنا
            </NavLink>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Cart */}
            <Link to={`/store/${slug}/cart`}>
              <div className="relative hover:bg-gray-50 dark:hover:bg-gray-900 p-2 rounded-full transition-colors">
                <ShoppingBag className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)]">
                    {cartCount}
                  </Badge>
                )}
              </div>
            </Link>

            {/* Auth */}
            {isCustomerAuthenticated && customerUser?.role === 'customer' ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hidden sm:flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[var(--theme-primary)] overflow-hidden">
                      {customerUser.avatar ? (
                        <img src={customerUser.avatar} alt={customerUser.name} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-sm font-medium max-w-[100px] truncate">{customerUser.name}</span>
                    <ChevronDown className="w-3 h-3 text-gray-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>حسابي</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate(`/store/${slug}/orders`)}>
                    طلباتي
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate(`/store/${slug}/profile`)}>
                    الملف الشخصي
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600" onClick={handleLogout}>
                    <LogOut className="w-4 h-4 ml-2" />
                    تسجيل الخروج
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to={`/store/${slug}/auth`}>
                <Button variant="outline" className="hidden sm:flex gap-2">
                  <User className="w-4 h-4" />
                  تسجيل الدخول
                </Button>
                <Button variant="ghost" size="icon" className="sm:hidden">
                  <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-950 border-t dark:border-gray-800 p-4 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col gap-2">
              <Link 
                to={`/store/${slug}`} 
                onClick={() => setIsMenuOpen(false)}
                className="p-3 text-base font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
              >
                الرئيسية
              </Link>
              <Link 
                to={`/store/${slug}/products`} 
                onClick={() => setIsMenuOpen(false)}
                className="p-3 text-base font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
              >
                المنتجات
              </Link>
              {!isCustomerAuthenticated && (
                <Link 
                  to={`/store/${slug}/auth`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 text-base font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  تسجيل الدخول / إنشاء حساب
                </Link>
              )}
              {isCustomerAuthenticated && (
                <>
                  <Link 
                    to={`/store/${slug}/orders`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="p-3 text-base font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    طلباتي
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="p-3 text-right text-base font-medium text-red-600 bg-red-50 dark:bg-red-900/10 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    تسجيل الخروج
                  </button>
                </>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* About Store */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                {store.logo && <img src={store.logo} alt={store.name} className="w-8 h-8 rounded object-cover" />}
                <span className="font-bold text-xl">{store.name}</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md leading-relaxed">
                {store.description || 'مرحباً بكم في متجرنا. نحن نسعى دائماً لتقديم أفضل المنتجات بأفضل الأسعار.'}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li><Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)] transition-colors">الرئيسية</Link></li>
                <li><Link to={`/store/${slug}/products`} className="hover:text-[var(--theme-primary)] transition-colors">المنتجات</Link></li>
                <li><Link to={`/store/${slug}/about`} className="hover:text-[var(--theme-primary)] transition-colors">عن المتجر</Link></li>
                <li><Link to={`/store/${slug}/contact`} className="hover:text-[var(--theme-primary)] transition-colors">تواصل معنا</Link></li>
                <li><Link to={`/store/${slug}/auth`} className="hover:text-[var(--theme-primary)] transition-colors">حسابي</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-4">تواصل معنا</h4>
              <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                {store.email && (
                  <li className="flex items-center gap-2">
                    <Mail className="w-4 h-4 shrink-0 text-[var(--theme-primary)]" />
                    <span>{store.email}</span>
                  </li>
                )}
                {store.phone && (
                  <li className="flex items-center gap-2">
                    <Phone className="w-4 h-4 shrink-0 text-[var(--theme-primary)]" />
                    <span dir="ltr">{store.phone}</span>
                  </li>
                )}
                {store.city && (
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0 text-blue-600" />
                    <span>{store.city}, {store.country}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t dark:border-gray-800 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} {store.name}. جميع الحقوق محفوظة. مشغل بواسطة Rork.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function StoreLayout() {
  return (
    <StoreProvider>
      <StoreLayoutInner />
    </StoreProvider>
  );
}
