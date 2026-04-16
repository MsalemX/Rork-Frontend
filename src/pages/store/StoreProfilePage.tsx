import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  ChevronRight, 
  Save, 
  Loader2,
  Settings,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Camera,
  Eye,
  EyeOff
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useStore } from '@/contexts/StoreContext';
import { publicStoreApi, uploadImageApi } from '@/services/api';
import { toast } from 'sonner';

export default function StoreProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const { customerUser, updateCustomerUser } = useAuth();
  const { store } = useStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: customerUser?.name || '',
    email: customerUser?.email || '',
    phone: customerUser?.phone || '',
    avatar: customerUser?.avatar || '',
  });

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    new_password_confirmation: '',
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await publicStoreApi.updateProfile(slug!, formData);
      if (res.success) {
        updateCustomerUser(res.data);
        toast.success('تم تحديث الملف الشخصي بنجاح');
      } else {
        toast.error(res.message || 'فشل تحديث الملف الشخصي');
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل تحديث الملف الشخصي');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.new_password !== passwordData.new_password_confirmation) {
      toast.error('كلمات المرور الجديدة غير متطابقة');
      return;
    }

    setLoading(true);
    try {
      const res = await publicStoreApi.changePassword(slug!, passwordData);
      if (res.success) {
        toast.success('تم تغيير كلمة المرور بنجاح');
        setPasswordData({
          current_password: '',
          new_password: '',
          new_password_confirmation: '',
        });
      } else {
        toast.error(res.message || 'فشل تغيير كلمة المرور');
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل تغيير كلمة المرور');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('حجم الصورة يجب أن يكون أقل من 2 ميجابايت');
      return;
    }

    setLoading(true);
    try {
      // Upload the file to server and get a real URL
      const uploadRes = await uploadImageApi(file, 'avatars');
      if (!uploadRes.success || !uploadRes.url) {
        toast.error('فشل رفع الصورة');
        return;
      }
      const avatarUrl = uploadRes.url;
      const res = await publicStoreApi.updateProfile(slug!, { ...formData, avatar: avatarUrl });
      if (res.success) {
        setFormData(prev => ({ ...prev, avatar: avatarUrl }));
        updateCustomerUser(res.data);
        toast.success('تم تحديث الصورة الشخصية');
      } else {
        toast.error(res.message || 'فشل تحديث الصورة');
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل تحديث الصورة');
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)] font-medium transition-colors">الرئيسية</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <span className="text-gray-900 dark:text-white font-bold">الملف الشخصي</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 shrink-0 space-y-4">
          <Card className="border-none shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 rounded-[2.5rem] overflow-hidden bg-white dark:bg-gray-950">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative group">
                  <div className="w-24 h-24 bg-[var(--theme-primary)]/20 dark:bg-blue-900/30 rounded-3xl flex items-center justify-center mb-4 ring-4 ring-blue-50 dark:ring-blue-900/10 overflow-hidden">
                    {formData.avatar ? (
                      <img src={formData.avatar} alt={customerUser?.name} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-12 h-12 text-[var(--theme-primary)]" />
                    )}
                  </div>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-lg border dark:border-gray-700 text-[var(--theme-primary)] hover:scale-110 transition-transform"
                    disabled={loading}
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleAvatarChange}
                  />
                </div>
                <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mb-1">{customerUser?.name}</h2>
                <p className="text-sm text-gray-500 mb-4">{customerUser?.email}</p>
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  حساب موثق
                </div>
              </div>

              <nav className="mt-8 space-y-2">
                {[
                  { icon: User, label: 'بيانات الشخصية', id: 'profile' },
                  { icon: ShoppingBag, label: 'قائمة الطلبات', onClick: () => window.location.href = `/store/${slug}/orders` },
                  { icon: Lock, label: 'تغيير كلمة المرور', id: 'password' },
                ].map((item: any, idx) => (
                  <button
                    key={idx}
                    onClick={item.onClick || (() => setActiveTab(item.id))}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                      (item.id && activeTab === item.id) 
                        ? 'bg-[var(--theme-primary)] text-white shadow-md' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-[var(--theme-primary)]'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          <Card className="border-none shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 rounded-[2.5rem] bg-white dark:bg-gray-950">
            <CardHeader className="p-8 border-b dark:border-gray-800">
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-[var(--theme-primary)]/20 dark:bg-blue-900/30 rounded-2xl">
                    {activeTab === 'profile' ? <Settings className="w-6 h-6 text-[var(--theme-primary)]" /> : <Lock className="w-6 h-6 text-[var(--theme-primary)]" />}
                 </div>
                 <div>
                    <CardTitle className="text-2xl font-black">
                      {activeTab === 'profile' ? 'إعدادات الملف الشخصي' : 'تغيير كلمة المرور'}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {activeTab === 'profile' 
                        ? 'قم بتعديل بياناتك لضمان سهولة التواصل وتسليم الطلبات' 
                        : 'تأكد من اختيار كلمة مرور قوية لحماية حسابك'}
                    </CardDescription>
                 </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {activeTab === 'profile' ? (
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="p-name" className="text-sm font-bold mr-1">الاسم الكامل</Label>
                      <div className="relative group">
                        <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[var(--theme-primary)] transition-colors" />
                        <Input 
                          id="p-name" 
                          className="pr-12 h-14 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus:ring-[var(--theme-primary)]"
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="p-phone" className="text-sm font-bold mr-1">رقم الجوال</Label>
                      <div className="relative group">
                        <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[var(--theme-primary)] transition-colors" />
                        <Input 
                          id="p-phone" 
                          className="pr-12 h-14 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus:ring-[var(--theme-primary)]"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="p-email" className="text-sm font-bold mr-1">البريد الإلكتروني</Label>
                    <div className="relative group">
                      <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[var(--theme-primary)] transition-colors" />
                      <Input 
                        id="p-email" 
                        type="email"
                        className="pr-12 h-14 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus:ring-[var(--theme-primary)]"
                        value={formData.email}
                        disabled
                      />
                    </div>
                    <p className="text-[10px] text-gray-400 mr-2">* لا يمكن تغيير البريد الإلكتروني لدواعي أمنية</p>
                  </div>

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      className="h-14 px-10 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 gap-3 transition-all duration-300"
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                      حفظ التغييرات
                    </Button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleChangePassword} className="space-y-6 max-w-lg">
                  <div className="space-y-2">
                    <Label className="text-sm font-bold mr-1">كلمة المرور الحالية</Label>
                    <div className="relative group">
                      <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[var(--theme-primary)] transition-colors" />
                      <Input 
                        type={showCurrentPassword ? "text" : "password"}
                        className="pr-12 pl-12 h-14 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus:ring-[var(--theme-primary)]"
                        value={passwordData.current_password}
                        onChange={e => setPasswordData({ ...passwordData, current_password: e.target.value })}
                        required
                      />
                      <button 
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-bold mr-1">كلمة المرور الجديدة</Label>
                    <div className="relative group">
                      <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[var(--theme-primary)] transition-colors" />
                      <Input 
                        type={showNewPassword ? "text" : "password"}
                        className="pr-12 pl-12 h-14 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus:ring-[var(--theme-primary)]"
                        value={passwordData.new_password}
                        onChange={e => setPasswordData({ ...passwordData, new_password: e.target.value })}
                        required
                      />
                      <button 
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-bold mr-1">تأكيد كلمة المرور الجديدة</Label>
                    <div className="relative group">
                      <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[var(--theme-primary)] transition-colors" />
                      <Input 
                        type="password"
                        className="pr-12 h-14 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 focus:ring-[var(--theme-primary)]"
                        value={passwordData.new_password_confirmation}
                        onChange={e => setPasswordData({ ...passwordData, new_password_confirmation: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      className="h-14 px-10 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 gap-3 transition-all duration-300"
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                      تحديث كلمة المرور
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
            <CardFooter className="p-8 bg-gray-50/50 dark:bg-gray-800/50 rounded-b-[2.5rem] border-t dark:border-gray-800">
               <div className="flex items-center gap-3 text-red-600 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/10 px-4 py-2 rounded-xl transition-all">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-sm font-bold">حذق الحساب بشكل نهائي</span>
               </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
