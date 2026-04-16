import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Store,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Fingerprint,
  Smartphone,
  Apple,
  Chrome,
  ArrowRight,
  Shield,
  Check,
  User as UserIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/services/api';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function AuthPage() {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'password' | 'pin' | 'biometric'>('password');
  
  // Login states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pin, setPin] = useState(['', '', '', '', '', '']);
  const [rememberDevice, setRememberDevice] = useState(false);
  
  // Register states
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await api.auth.login(email, password);
      const user = response.data.user;
      
      // Role validation for Admin/Merchant login
      if (user.role === 'customer') {
        toast.error('هذا الحساب مسجل كعميل. يرجى تسجيل الدخول من صفحة المتجر.');
        setIsLoading(false);
        return;
      }

      adminLogin(user, response.data.token);
      toast.success('تم تسجيل الدخول بنجاح');
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل تسجيل الدخول. تأكد من صحة البيانات.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await api.auth.register({
        name: registerName,
        email: registerEmail,
        password: registerPassword,
        phone: registerPhone
      });
      const user = response.data.user;

      // Role validation
      if (user.role === 'customer') {
        toast.error('حدث خطأ في تحديد نوع الحساب. يرجى المحاولة مرة أخرى.');
        setIsLoading(false);
        return;
      }

      adminLogin(user, response.data.token);
      toast.success('تم إنشاء الحساب بنجاح! متجرك جاهز الآن.');
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل إنشاء الحساب. تأكد من صحة البيانات.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePinLogin = async () => {
    const pinCode = pin.join('');
    if (pinCode.length !== 6) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.info('هذه الميزة تحت التطوير. استخدم كلمة المرور حالياً.');
    }, 1000);
  };

  const handleBiometricLogin = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.info('هذه الميزة تحت التطوير. استخدم كلمة المرور حالياً.');
    }, 1500);
  };

  const handlePinChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    if (value && index < 5) {
      const nextInput = document.getElementById(`pin-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-8">
        {/* Left Side - Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0d9488] to-[#14b8a6] rounded-xl flex items-center justify-center">
                <Store className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Rork Store</h1>
                <p className="text-sm text-gray-500">منصة التجارة الإلكترونية</p>
              </div>
            </Link>
          </div>

          {/* Toggle Login/Register */}
          <div className="flex gap-1 mb-8 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setIsLogin(true)}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                isLogin ? "bg-white shadow-sm text-[#0d9488]" : "text-gray-500 hover:text-gray-700"
              )}
            >
              تسجيل الدخول
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                !isLogin ? "bg-white shadow-sm text-[#0d9488]" : "text-gray-500 hover:text-gray-700"
              )}
            >
              إنشاء حساب
            </button>
          </div>

          {isLogin ? (
            /* Login Form */
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <Tabs value={loginMethod} onValueChange={(v) => setLoginMethod(v as any)} className="mb-6">
                <TabsList className="grid grid-cols-3 w-full">
                  <TabsTrigger value="password">كلمة المرور</TabsTrigger>
                  <TabsTrigger value="pin">الرمز السري</TabsTrigger>
                  <TabsTrigger value="biometric">البصمة</TabsTrigger>
                </TabsList>

                <TabsContent value="password">
                  <form onSubmit={handleLogin} className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني</Label>
                      <div className="relative">
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          className="pr-10"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">كلمة المرور</Label>
                      <div className="relative">
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="pr-10 pl-10"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox id="remember" checked={rememberDevice} onCheckedChange={(v) => setRememberDevice(!!v)} />
                        <Label htmlFor="remember" className="text-sm cursor-pointer">تذكر هذا الجهاز</Label>
                      </div>
                      <button type="button" className="text-sm text-[#0d9488] hover:underline">نسيت كلمة المرور؟</button>
                    </div>

                    <Button type="submit" className="w-full bg-[#0d9488] hover:bg-[#0f766e] h-12" disabled={isLoading}>
                      {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "تسجيل الدخول"}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="pin" className="pt-4">
                  <div className="text-center mb-6">
                    <Smartphone className="w-12 h-12 text-[#0d9488] mx-auto mb-4" />
                    <h3 className="font-bold text-lg">أدخل الرمز السري</h3>
                  </div>
                  <div className="flex justify-center gap-2 mb-6">
                    {pin.map((digit, index) => (
                      <Input
                        key={index}
                        id={`pin-${index}`}
                        type="password"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handlePinChange(index, e.target.value)}
                        className="w-12 h-14 text-center text-2xl font-bold"
                      />
                    ))}
                  </div>
                  <Button onClick={handlePinLogin} className="w-full bg-[#0d9488]" disabled={isLoading || pin.join('').length !== 6}>تأكيد</Button>
                </TabsContent>

                <TabsContent value="biometric" className="pt-4 text-center">
                  <div className="w-24 h-24 bg-[#0d9488]/10 rounded-full flex items-center justify-center mx-auto mb-6 cursor-pointer" onClick={handleBiometricLogin}>
                    <Fingerprint className="w-12 h-12 text-[#0d9488]" />
                  </div>
                  <p className="text-gray-500">مسح البصمة للدخول السريع</p>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegister} className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
              <div className="space-y-2">
                <Label htmlFor="reg-name">الاسم الكامل</Label>
                <div className="relative">
                  <UserIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="reg-name"
                    placeholder="أدخل اسمك الكامل"
                    className="pr-10"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-email">البريد الإلكتروني</Label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="your@email.com"
                    className="pr-10"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-phone">رقم الهاتف</Label>
                <div className="relative">
                  <Smartphone className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="reg-phone"
                    placeholder="05xxxxxxx"
                    className="pr-10"
                    value={registerPhone}
                    onChange={(e) => setRegisterPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-password">كلمة المرور</Label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="pr-10 pl-10"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full bg-[#0d9488] hover:bg-[#0f766e] h-12 mt-4" disabled={isLoading}>
                {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "إنشاء الحساب"}
              </Button>
            </form>
          )}

          {/* Social Auth */}
          <div className="mt-8">
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
              <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">أو المتابعة عبر</span></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="gap-2"><Chrome className="w-4 h-4 text-red-500" /> Google</Button>
              <Button variant="outline" className="gap-2"><Apple className="w-4 h-4" /> Apple</Button>
            </div>
          </div>
        </div>

        {/* Right Side - Info */}
        <div className="hidden lg:flex flex-col justify-center text-gray-900 space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">أنشئ متجرك <span className="text-[#0d9488]">في دقائق</span></h2>
            <p className="text-lg text-gray-600">انضم لأكثر من 10,000 تاجر يثقون بمنصتنا لإدارة تجارتهم الإلكترونية.</p>
          </div>
          <div className="space-y-4">
            {[
              "إدارة كاملة للمنتجات والطلبات",
              "دعم فني متواصل 24/7",
              "تقارير وتحليلات ذكية لمتجرك",
              "تكامل مع أفضل بوابات الدفع"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-[#0d9488] rounded-full flex items-center justify-center"><Check className="w-4 h-4 text-white" /></div>
                <span className="font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
