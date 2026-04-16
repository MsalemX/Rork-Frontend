import { useState, useEffect } from 'react';
import {
  Settings,
  Globe,
  Loader2,
  Save,
  Mail,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import api from '@/services/api';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [settings, setSettings] = useState({
    site_name: '',
    support_email: '',
    maintenance_mode: false,
    allow_registration: true,
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res: any = await api.admin.settings.get();
      if (res.success && res.data) {
        setSettings({
          site_name: res.data.site_name || '',
          support_email: res.data.support_email || '',
          maintenance_mode: res.data.maintenance_mode === 'true' || res.data.maintenance_mode === true,
          allow_registration: res.data.allow_registration === 'true' || res.data.allow_registration === true,
        });
      }
    } catch (error) {
      toast.error('فشل في تحميل الإعدادات');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res: any = await api.admin.settings.update({
        ...settings,
        maintenance_mode: settings.maintenance_mode.toString(),
        allow_registration: settings.allow_registration.toString(),
      });
      if (res.success) {
        toast.success('تم حفظ الإعدادات بنجاح');
      }
    } catch (error) {
      toast.error('فشل في حفظ الإعدادات');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">إعدادات المنصة</h1>
          <p className="text-gray-500 dark:text-gray-400">
            إدارة إعدادات المنصة العامة والحماية
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="bg-[#0d9488] hover:bg-[#0f766e]">
          {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          حفظ التغييرات
        </Button>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="grid w-full grid-cols-2 lg:w-auto">
          <TabsTrigger value="general">عام</TabsTrigger>
          <TabsTrigger value="security">الأمان</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                إعدادات عامة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>اسم المنصة</Label>
                <Input 
                  value={settings.site_name}
                  onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                  placeholder="Rork Platform"
                />
              </div>
              <div className="space-y-2">
                <Label>البريد الإلكتروني للدعم</Label>
                <Input 
                  type="email"
                  value={settings.support_email}
                  onChange={(e) => setSettings({ ...settings, support_email: e.target.value })}
                  placeholder="support@example.com"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                خيارات الأمان والوصول
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">وضع الصيانة</p>
                  <p className="text-sm text-gray-500">إيقاف وصول المستخدمين للمنصة مؤقتاً</p>
                </div>
                <Switch 
                  checked={settings.maintenance_mode}
                  onCheckedChange={(val) => setSettings({ ...settings, maintenance_mode: val })}
                />
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">السماح بالتسجيل المباشر</p>
                  <p className="text-sm text-gray-500">السماح للتجار بإنشاء حسابات جديدة</p>
                </div>
                <Switch 
                  checked={settings.allow_registration}
                  onCheckedChange={(val) => setSettings({ ...settings, allow_registration: val })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
