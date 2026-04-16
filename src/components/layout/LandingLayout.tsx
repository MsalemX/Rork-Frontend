import { Link, Outlet } from 'react-router-dom';
import { 
  Store, 
  Menu, 
  X, 
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Globe,
  HelpCircle,
  FileText,
  Shield,
  RefreshCcw,
  Briefcase,
  BookOpen,
  Code,
  Users,
  TrendingUp,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useThemeEditor } from '@/contexts/ThemeEditorContext';
import { Save, Eye, EyeOff, Loader2 } from 'lucide-react';

const mainNavItems = [
  { label: 'الرئيسية', href: '/landing' },
  { label: 'من نحن', href: '/about' },
  { label: 'المميزات', href: '/features' },
  { label: 'الأسعار', href: '/pricing' },
  { label: 'المدونة', href: '/blog' },
];

const resourcesNavItems = [
  { label: 'مركز المساعدة', href: '/help', icon: HelpCircle },
  { label: 'التوثيق', href: '/docs', icon: BookOpen },
  { label: 'API', href: '/api', icon: Code },
  { label: 'الفيديوهات', href: '/videos', icon: Video },
];

const companyNavItems = [
  { label: 'الوظائف', href: '/jobs', icon: Briefcase },
  { label: 'الشركاء', href: '/partners', icon: Users },
  { label: 'المسوقون', href: '/marketers', icon: TrendingUp },
];

const legalNavItems = [
  { label: 'الشروط والأحكام', href: '/terms', icon: FileText },
  { label: 'سياسة الخصوصية', href: '/privacy', icon: Shield },
  { label: 'الأسئلة الشائعة', href: '/faq', icon: HelpCircle },
  { label: 'سياسة الإرجاع', href: '/refund', icon: RefreshCcw },
  { label: 'الشروط التجارية', href: '/commercial-terms', icon: Briefcase },
];

export default function LandingLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isEditing, setIsEditing, saveSettings, isLoading, themeSettings } = useThemeEditor();

  const hasChanges = Object.keys(themeSettings).length > 0;

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Save Bar (Only when editing) */}
      {isEditing && (
        <div className="sticky top-0 z-[60] bg-[#0d9488] text-white py-2 px-4 shadow-lg flex items-center justify-between animate-in slide-in-from-top duration-300">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium">وضع التعديل المباشر نشط</span>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-white hover:bg-white/10"
              onClick={() => setIsEditing(false)}
              disabled={isLoading}
            >
              إلغاء
            </Button>
            <Button 
              size="sm" 
              className="bg-white text-[#0d9488] hover:bg-gray-100 gap-2"
              onClick={saveSettings}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              حفظ التغييرات
            </Button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={cn("sticky z-50 bg-white border-b border-gray-100", isEditing ? "top-[48px]" : "top-0")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/landing" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0d9488] to-[#14b8a6] rounded-xl flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">Rork Store</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {mainNavItems.map(item => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-gray-600 hover:text-[#0d9488] transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Resources Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-gray-600 hover:text-[#0d9488] transition-colors font-medium">
                  الموارد
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {resourcesNavItems.map(item => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link to={item.href} className="flex items-center gap-2">
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Company Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-gray-600 hover:text-[#0d9488] transition-colors font-medium">
                  الشركة
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {companyNavItems.map(item => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link to={item.href} className="flex items-center gap-2">
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/auth" className="text-gray-600 hover:text-[#0d9488] font-medium">
                تسجيل الدخول
              </Link>
              <Link to="/auth">
                <Button className="bg-[#0d9488] hover:bg-[#0f766e] text-white">
                  ابدأ مجاناً
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-4 space-y-4">
              {mainNavItems.map(item => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-600 hover:text-[#0d9488] font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-semibold text-gray-400 mb-2">الموارد</p>
                {resourcesNavItems.map(item => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-gray-600 hover:text-[#0d9488]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-semibold text-gray-400 mb-2">الشركة</p>
                {companyNavItems.map(item => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-gray-600 hover:text-[#0d9488]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
                <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    تسجيل الدخول
                  </Button>
                </Link>
                <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-[#0d9488] hover:bg-[#0f766e] text-white">
                    ابدأ مجاناً
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link to="/landing" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0d9488] to-[#14b8a6] rounded-xl flex items-center justify-center">
                  <Store className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl">Rork Store</span>
              </Link>
              <p className="text-gray-400 mb-6 max-w-sm">
                منصة التجارة الإلكترونية الشاملة لإدارة متجرك بسهولة واحترافية
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#0d9488] rounded-lg flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#0d9488] rounded-lg flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#0d9488] rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#0d9488] rounded-lg flex items-center justify-center transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-[#0d9488] rounded-lg flex items-center justify-center transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h3 className="font-bold text-lg mb-4">المنتج</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/features" className="text-gray-400 hover:text-white transition-colors">
                    المميزات
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">
                    الأسعار
                  </Link>
                </li>
                <li>
                  <Link to="/partners" className="text-gray-400 hover:text-white transition-colors">
                    الشركاء
                  </Link>
                </li>
                <li>
                  <Link to="/marketers" className="text-gray-400 hover:text-white transition-colors">
                    المسوقون
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-bold text-lg mb-4">الموارد</h3>
              <ul className="space-y-3">
                {resourcesNavItems.map(item => (
                  <li key={item.href}>
                    <Link to={item.href} className="text-gray-400 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-bold text-lg mb-4">الشركة</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                    من نحن
                  </Link>
                </li>
                <li>
                  <Link to="/jobs" className="text-gray-400 hover:text-white transition-colors">
                    الوظائف
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                    المدونة
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                    الشروط والأحكام
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                    سياسة الخصوصية
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-gray-400 hover:text-white transition-colors">
                    الأسئلة الشائعة
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-wrap gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <span>9200XXXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span>support@rork.store</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                <span>www.rork.store</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Rork Store. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/refund" className="text-gray-400 hover:text-white transition-colors">
                سياسة الإرجاع
              </Link>
              <Link to="/commercial-terms" className="text-gray-400 hover:text-white transition-colors">
                الشروط التجارية
              </Link>
            </div>
          </div>
        </div>
      {/* Floating Edit Toggle (Mock: only visible if user is admin) */}
      <div className="fixed bottom-6 left-6 z-[100]">
        <Button
          onClick={() => setIsEditing(!isEditing)}
          className={cn(
            "rounded-full w-14 h-14 shadow-2xl transition-all duration-300",
            isEditing 
              ? "bg-red-500 hover:bg-red-600 rotate-180" 
              : "bg-[#0d9488] hover:bg-[#0f766e]"
          )}
        >
          {isEditing ? (
            <EyeOff className="w-6 h-6" />
          ) : (
            <Eye className="w-6 h-6" />
          )}
        </Button>
      </div>

      </footer>
    </div>
  );
}
