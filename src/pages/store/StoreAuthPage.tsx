import React, { useState } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Phone,
  ArrowRight,
  Loader2,
  CheckCircle2,
  UserPlus,
  LogIn
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/contexts/StoreContext';
import { useAuth } from '@/contexts/AuthContext';
import { publicStoreApi } from '@/services/api';
import { toast } from 'sonner';

export default function StoreAuthPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const { store } = useStore();
  const auth = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const redirect = searchParams.get('redirect');

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await publicStoreApi.login(slug!, loginData);
      if (res.success) {
        const user = res.data.user;

        // Role validation: Merchants/Admins cannot login as customers from here
        if (user.role !== 'customer') {
          toast.error('هذا الحساب مسجل كتاجر. يرجى استخدام حساب عميل للطلب من المتجر.');
          setLoading(false);
          return;
        }

        auth.customerLogin(user, res.data.token);
        toast.success('تم تسجيل الدخول بنجاح');

        if (redirect === 'checkout') {
          navigate(`/store/${slug}/checkout`);
        } else {
          navigate(`/store/${slug}`);
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'بيانات الدخول غير صحيحة');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      toast.error('كلمات المرور غير متطابقة');
      return;
    }
    setLoading(true);
    try {
      const res = await publicStoreApi.register(slug!, registerData);
      if (res.success) {
        const user = res.data.user;

        // Role validation
        if (user.role !== 'customer') {
          toast.error('حدثت مشكلة في إنشاء الحساب. يرجى استخدام بريد إلكتروني مختلف.');
          setLoading(false);
          return;
        }

        auth.customerLogin(user, res.data.token);
        toast.success('تم إنشاء الحساب بنجاح');

        if (redirect === 'checkout') {
          navigate(`/store/${slug}/checkout`);
        } else {
          navigate(`/store/${slug}`);
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل إنشاء الحساب');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex">
      {/* Visual Identity Side (Desktop Only) */}
      <div className="hidden lg:flex w-1/2 relative bg-[var(--theme-primary)] items-center justify-center p-12 overflow-hidden overflow-y-hidden">
        {store.cover_image && (
          <img
            src={store.cover_image}
            alt={store.name}
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <div className="relative z-20 text-white w-full max-w-lg">
          <Badge className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border-white/20 mb-6 py-1.5 px-4 shadow-sm">
            بوابة العملاء
          </Badge>
          <h2 className="text-5xl font-extrabold mb-6 leading-tight drop-shadow-md">{store.name}</h2>
          <p className="text-xl text-gray-200 leading-relaxed font-light drop-shadow">
            قم بتسجيل الدخول للاستمتاع بتجربة تسوق فريدة وإدارة طلباتك بكل سهولة.
          </p>
        </div>
      </div>

      {/* Auth Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-gray-50 dark:bg-gray-950">
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Header */}
          <div className="text-center mb-8">
            {store.logo ? (
              <img src={store.logo} alt={store.name} className="w-16 h-16 rounded-2xl mx-auto mb-4 object-cover shadow-lg" />
            ) : (
              <div className="w-16 h-16 bg-[var(--theme-primary)] rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg">
                {store.name?.[0]}
              </div>
            )}
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">أهلاً بك</h1>
            <p className="text-gray-500 mt-2">تسجيل الدخول أو إنشاء حساب لمتابعة طلبك</p>
          </div>

          <Card className="border-none shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-[2rem] overflow-hidden bg-white dark:bg-gray-900">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid grid-cols-2 h-14 p-1 bg-gray-100 dark:bg-gray-800 rounded-none border-b dark:border-gray-700">
                <TabsTrigger value="login" className=" data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:shadow-sm rounded-md font-bold text-sm transition-all duration-300">
                  تسجيل الدخول
                </TabsTrigger>
                <TabsTrigger value="register" className=" data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:shadow-sm rounded-md font-bold text-sm transition-all duration-300">
                  إنشاء حساب
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="p-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="example@mail.com"
                        className="pr-10 h-11 bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus-visible:ring-[var(--theme-primary)] transition-all"
                        required
                        value={loginData.email}
                        onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">كلمة المرور</Label>
                      <Link to="#" className="text-xs text-[var(--theme-primary)] hover:underline">نسيت كلمة المرور؟</Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="******"
                        className="pr-10 h-11 bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus-visible:ring-[var(--theme-primary)] transition-all"
                        required
                        value={loginData.password}
                        onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-12 bg-[var(--theme-primary)] hover:opacity-90 text-white font-bold rounded-xl transition-opacity shadow-md"
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin ml-2" /> : <LogIn className="w-5 h-5 ml-2" />}
                    دخول
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register" className="p-6">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-name">الاسم الكامل</Label>
                    <div className="relative">
                      <User className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        id="reg-name"
                        placeholder="اسمك هنا"
                        className="pr-10 h-11 bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus-visible:ring-[var(--theme-primary)]"
                        required
                        value={registerData.name}
                        onChange={e => setRegisterData({ ...registerData, name: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-email">البريد الإلكتروني</Label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        id="reg-email"
                        type="email"
                        placeholder="example@mail.com"
                        className="pr-10 h-11 bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus-visible:ring-[var(--theme-primary)]"
                        required
                        value={registerData.email}
                        onChange={e => setRegisterData({ ...registerData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-phone">رقم الجوال (اختياري)</Label>
                    <div className="relative">
                      <Phone className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        id="reg-phone"
                        placeholder="05xxxxxxx"
                        className="pr-10 h-11 bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus-visible:ring-[var(--theme-primary)]"
                        value={registerData.phone}
                        onChange={e => setRegisterData({ ...registerData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-password">كلمة المرور</Label>
                      <Input
                        id="reg-password"
                        type="password"
                        placeholder="******"
                        className="h-11 bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700"
                        required
                        value={registerData.password}
                        onChange={e => setRegisterData({ ...registerData, password: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">تأكيد كلمة المرور</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        placeholder="******"
                        className="h-11 bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus-visible:ring-[var(--theme-primary)]"
                        required
                        value={registerData.confirmPassword}
                        onChange={e => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-12 bg-[var(--theme-primary)] hover:opacity-90 text-white font-bold rounded-xl transition-all shadow-md mt-6"
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin ml-2" /> : <UserPlus className="w-5 h-5 ml-2" />}
                    إنشاء حساب
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <CardFooter className="p-6 pt-0 flex flex-col items-center gap-4 text-center">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--theme-primary)]" />
                <span className="text-xs text-gray-500">منصة آمنة 100%</span>
              </div>
              <p className="text-[10px] text-gray-400">
                بالمتابعة، أنت توافق على شروط الخدمة وسياسة الخصوصية الخاصة بمتجر {store.name}
              </p>
            </CardFooter>
          </Card>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link to={`/store/${slug}`} className="text-sm text-gray-500 hover:text-[var(--theme-primary)] transition-colors flex items-center justify-center gap-2">
              العودة للمتجر
              <ArrowRight className="w-4 h-4 rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
