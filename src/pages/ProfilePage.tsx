import { useState, useRef } from 'react';
import { User, Shield, Key, Loader2, Save, Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import api, { uploadImageApi } from '@/services/api';

export default function ProfilePage() {
  const { adminUser: user, updateAdminUser, isAdminAuthenticated } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [avatarUrlInput, setAvatarUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    new_password_confirmation: '',
  });
  
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('حجم الصورة يجب أن يكون أقل من 2 ميجابايت');
      return;
    }

    setIsUploading(true);
    try {
      const uploadRes = await uploadImageApi(file, 'avatars');
      if (uploadRes.success && uploadRes.url) {
        const updateRes = await api.auth.updateProfile({ avatar: uploadRes.url });
        if (updateRes.success) {
          toast.success('تم تحديث الصورة الشخصية بنجاح');
          if (updateRes.data) updateAdminUser(updateRes.data);
        } else {
          toast.error('فشل تحديث بيانات الملف الشخصي');
        }
      } else {
        toast.error('فشل رفع الصورة');
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء معالجة الصورة');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleUrlSave = async () => {
    if (!avatarUrlInput.startsWith('http')) {
      toast.error('يرجى إدخال رابط صحيح يبدأ بـ http');
      return;
    }
    setIsUploading(true);
    try {
      const updateRes = await api.auth.updateProfile({ avatar: avatarUrlInput.trim() });
      if (updateRes.success) {
        toast.success('تم تحديث الصورة الشخصية بنجاح');
        if (updateRes.data) updateAdminUser(updateRes.data);
        setAvatarUrlInput('');
        setShowUrlInput(false);
      } else {
        toast.error('فشل تحديث الصورة');
      }
    } catch (error) {
      toast.error('حدث خطأ في الاتصال');
    } finally {
      setIsUploading(false);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res: any = await api.auth.updateProfile(formData);
      
      if (res.success) {
        toast.success('تم تحديث الملف الشخصي بنجاح');
        if (res.data) {
          updateAdminUser(res.data);
        }
      } else {
        toast.error(res.message || 'حدث خطأ أثناء التحديث');
      }
    } catch (error) {
      toast.error('حدث خطأ في الاتصال بالخادم');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.new_password !== passwordData.new_password_confirmation) {
      toast.error('كلمات المرور الجديدة غير متطابقة');
      return;
    }
    if (passwordData.new_password.length < 8) {
      toast.error('كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل');
      return;
    }

    setIsSaving(true);
    try {
      const res: any = await api.auth.changePassword(passwordData);
      
      if (res.success) {
        toast.success('تم تغيير كلمة المرور بنجاح');
        setPasswordData({ current_password: '', new_password: '', new_password_confirmation: '' });
      } else {
        toast.error(res.message || 'حدث خطأ أثناء تغيير كلمة المرور');
      }
    } catch (error) {
      toast.error('حدث خطأ في الاتصال بالخادم');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الملف الشخصي</h1>
        <p className="text-gray-500 dark:text-gray-400">إدارة معلومات حسابك الشخصي وكلمة المرور</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                المعلومات الشخصية
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="flex items-start gap-4 mb-6">
                  <img 
                    src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} 
                    alt="Profile"
                    className="w-20 h-20 rounded-full border border-gray-200 object-cover shrink-0"
                  />
                  <div className="flex-1">
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleFileChange}
                    />
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={handleAvatarClick}
                        disabled={isUploading}
                      >
                        {isUploading ? <Loader2 className="w-4 h-4 ml-2 animate-spin" /> : null}
                        رفع من الجهاز
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowUrlInput(!showUrlInput)}
                        disabled={isUploading}
                      >
                        <LinkIcon className="w-4 h-4 ml-1" />
                        إضافة رابط
                      </Button>
                    </div>
                    {showUrlInput && (
                      <div className="flex gap-2 mt-2">
                        <Input
                          value={avatarUrlInput}
                          onChange={(e) => setAvatarUrlInput(e.target.value)}
                          placeholder="https://example.com/avatar.jpg"
                          dir="ltr"
                          className="text-sm"
                        />
                        <Button type="button" size="sm" onClick={handleUrlSave} disabled={isUploading}>
                          {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'حفظ'}
                        </Button>
                      </div>
                    )}
                    <p className="text-xs text-gray-400 mt-1">JPG, PNG حتى 2MB</p>
                  </div>
                </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">الاسم كامل</Label>
                    <Input 
                      id="name" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">رقم الهاتف (اختياري)</Label>
                  <Input 
                    id="phone" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                
                <Button type="submit" disabled={isSaving} className="mt-4 bg-[#0d9488] hover:bg-[#0f766e]">
                  {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  حفظ التغييرات
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                تغيير كلمة المرور
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current_password">كلمة المرور الحالية</Label>
                  <Input 
                    id="current_password" 
                    type="password" 
                    value={passwordData.current_password}
                    onChange={(e) => setPasswordData({...passwordData, current_password: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="new_password">كلمة المرور الجديدة</Label>
                    <Input 
                      id="new_password" 
                      type="password" 
                      value={passwordData.new_password}
                      onChange={(e) => setPasswordData({...passwordData, new_password: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new_password_confirmation">تأكيد كلمة المرور الجديدة</Label>
                    <Input 
                      id="new_password_confirmation" 
                      type="password" 
                      value={passwordData.new_password_confirmation}
                      onChange={(e) => setPasswordData({...passwordData, new_password_confirmation: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" disabled={isSaving} variant="outline" className="mt-4">
                  {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Key className="w-4 h-4 mr-2" />}
                  تحديث كلمة المرور
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
