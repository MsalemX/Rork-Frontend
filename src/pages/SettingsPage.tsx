import { useState, useEffect } from 'react';
import {
  Store,
  User,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Mail,
  Save,
  Smartphone,
  Fingerprint,
  Key,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { storeSettingsApi } from '@/services/api';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

export default function SettingsPage() {
  const { adminUser: authUser } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [store, setStore] = useState<any>(null);
  const [user, setUser] = useState<any>(authUser);
  const [isLoading, setIsLoading] = useState(true);

  // Security toggles
  const [twoFactor, setTwoFactor] = useState(false);
  const [biometric, setBiometric] = useState(false);
  const [pin, setPin] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storeRes = await storeSettingsApi.get();
        if (storeRes.success && storeRes.data) {
          setStore(storeRes.data);
        } else {
          // Default empty store object if none exists
          setStore({
            name: '',
            email: '',
            description: '',
            currency: 'SAR',
            address: '',
          });
        }
        
        if (authUser) {
          setUser(authUser);
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
        toast.error('حدث خطأ أثناء تحميل البيانات');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [authUser]);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const res = await storeSettingsApi.update({
        name: store.name,
        description: store.description,
        email: store.email,
        phone: store.phone,
        currency: store.currency,
      });
      if (res.success) {
        toast.success('تم حفظ إعدادات المتجر بنجاح');
      } else {
        toast.error('فشل في حفظ إعدادات المتجر');
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء حفظ الإعدادات');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الإعدادات</h1>
          <p className="text-gray-500 dark:text-gray-400">
            إدارة إعدادات متجرك وحسابك
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            className="bg-[#0d9488] hover:bg-[#0f766e] gap-2"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            حفظ التغييرات
          </Button>
        </div>
      </div>

      <Tabs defaultValue="store">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto">
          <TabsTrigger value="store">المتجر</TabsTrigger>
          <TabsTrigger value="account">الحساب</TabsTrigger>
          <TabsTrigger value="security">الأمان</TabsTrigger>
          <TabsTrigger value="notifications">الإشعارات</TabsTrigger>
          <TabsTrigger value="payment">الدفع</TabsTrigger>
        </TabsList>
        
        {/* Store Settings */}
        <TabsContent value="store" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" />
                معلومات المتجر
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>اسم المتجر</Label>
                  <Input 
                    value={store?.name || ''} 
                    onChange={(e) => setStore({ ...store, name: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>تخصص المتجر (الوصف)</Label>
                  <Input 
                    value={store?.description || ''} 
                    onChange={(e) => setStore({ ...store, description: e.target.value })} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>البريد الإلكتروني للعملاء</Label>
                <Input 
                  type="email" 
                  value={store?.email || ''} 
                  onChange={(e) => setStore({ ...store, email: e.target.value })} 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>رقم الهاتف للعملاء</Label>
                  <Input 
                    value={store?.phone || ''} 
                    onChange={(e) => setStore({ ...store, phone: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>العملة</Label>
                  <Input 
                    value={store?.currency || 'SAR'} 
                    onChange={(e) => setStore({ ...store, currency: e.target.value })} 
                    disabled 
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Account Settings */}
        <TabsContent value="account" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                الملف الشخصي
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <img 
                  src={user?.avatar || "https://placehold.co/100x100?text=Avatar"} 
                  alt=""
                  className="w-20 h-20 rounded-full"
                />
                <div>
                  <Button variant="outline" className="mb-2">تغيير الصورة</Button>
                  <p className="text-sm text-gray-500">JPG, PNG حتى 2MB</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الاسم</Label>
                  <Input defaultValue={user?.name} />
                </div>
                <div className="space-y-2">
                  <Label>البريد الإلكتروني</Label>
                  <Input type="email" defaultValue={user?.email} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>رقم الهاتف</Label>
                <Input defaultValue={user?.phone} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                الأمان
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Key className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">كلمة المرور</p>
                    <p className="text-sm text-gray-500">آخر تغيير: منذ 3 أشهر</p>
                  </div>
                </div>
                <Button variant="outline">تغيير</Button>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">التحقق بخطوتين (2FA)</p>
                    <p className="text-sm text-gray-500">تأمين إضافي لحسابك</p>
                  </div>
                </div>
                <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Fingerprint className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">تسجيل الدخول بالبصمة</p>
                    <p className="text-sm text-gray-500">للأجهزة المدعومة</p>
                  </div>
                </div>
                <Switch checked={biometric} onCheckedChange={setBiometric} />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Key className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-medium">الرمز السري (PIN)</p>
                    <p className="text-sm text-gray-500">تسجيل دخول سريع</p>
                  </div>
                </div>
                <Switch checked={pin} onCheckedChange={setPin} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                إعدادات الإشعارات
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'طلبات جديدة', desc: 'إشعار عند استلام طلب جديد', default: true },
                { label: 'رسائل العملاء', desc: 'إشعار عند رسالة جديدة', default: true },
                { label: 'المنتجات نفدت', desc: 'إشعار عند نفاد منتج', default: true },
                { label: 'التقارير الأسبوعية', desc: 'إرسال تقرير أسبوعي', default: false },
                { label: 'العروض والتحديثات', desc: 'أخبار وعروض منصة', default: false },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  <Switch defaultChecked={item.default} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Settings */}
        <TabsContent value="payment" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                طرق الدفع
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: 'مدى', enabled: true },
                { name: 'Visa / Mastercard', enabled: true },
                { name: 'Apple Pay', enabled: true },
                { name: 'Google Pay', enabled: false },
                { name: 'الدفع عند الاستلام', enabled: true },
              ].map((method, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-gray-600" />
                    </div>
                    <span className="font-medium">{method.name}</span>
                  </div>
                  <Switch defaultChecked={method.enabled} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
