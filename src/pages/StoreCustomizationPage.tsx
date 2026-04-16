import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Save,
  Store,
  Palette,
  Globe,
  Link as LinkIcon,
  Image as ImageIcon,
  Loader2,
  Type,
  Check,
  Layout,
  Sparkles,
  Star,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import api, { productsApi, customersApi, ordersApi, uploadImageApi } from '@/services/api';
// We use mock themes for display, but the active selection is saved to DB.
import { themes } from '@/data/mockData';

const fontOptions = [
  { id: 'tajawal', name: 'Tajawal', sample: 'تجوال - خط عربي أنيق' },
  { id: 'cairo', name: 'Cairo', sample: 'القاهرة - خط عصري' },
  { id: 'alfont', name: 'Alfont', sample: 'الفونت - خط كلاسيكي' },
];

export default function StoreCustomizationPage() {
  const navigate = useNavigate();
  const [store, setStore] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const handleImageUpload = async (file: File, field: 'logo' | 'cover_image' | 'favicon') => {
    if (file.size > 2 * 1024 * 1024) {
      toast.error('حجم الصورة يجب أن يكون أقل من 2 ميجابايت');
      return;
    }
    setUploadingField(field);
    try {
      const res = await uploadImageApi(file, field === 'cover_image' ? 'covers' : field === 'favicon' ? 'favicons' : 'logos');
      if (res.success && res.url) {
        if (field === 'logo') setLogo(res.url);
        else if (field === 'cover_image') setCoverImage(res.url);
        else if (field === 'favicon') setFavicon(res.url);
        toast.success('تم رفع الصورة بنجاح');
      } else {
        toast.error('فشل رفع الصورة');
      }
    } catch (e) {
      toast.error('حدث خطأ أثناء رفع الصورة');
    } finally {
      setUploadingField(null);
    }
  };

  // Store General Info
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [logo, setLogo] = useState('');
  const [cover_image, setCoverImage] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // JSON Settings Data
  const [favicon, setFavicon] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#0d9488');
  const [secondaryColor, setSecondaryColor] = useState('#f59e0b');
  const [font, setFont] = useState('tajawal');
  const [activeTheme, setActiveTheme] = useState('1');

  // Homepage Content
  const [heroTitle, setHeroTitle] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [badgeText, setBadgeText] = useState('');

  // About Page Content
  const [aboutTitle, setAboutTitle] = useState('');
  const [aboutSubtitle, setAboutSubtitle] = useState('');
  const [aboutStory, setAboutStory] = useState('');
  const [aboutMission, setAboutMission] = useState('');
  const [aboutVision, setAboutVision] = useState('');

  // Contact Page Content
  const [contactTitle, setContactTitle] = useState('');
  const [contactSubtitle, setContactSubtitle] = useState('');
  const [workingHours, setWorkingHours] = useState('');

  // About Page Stats (manual overrides)
  const [statCustomers, setStatCustomers] = useState('');
  const [statProducts, setStatProducts] = useState('');
  const [statYears, setStatYears] = useState('');
  const [statOrders, setStatOrders] = useState('');

  // Homepage Trust Stats
  const [heroStat1Num, setHeroStat1Num] = useState('');
  const [heroStat1Label, setHeroStat1Label] = useState('');
  const [heroStat2Num, setHeroStat2Num] = useState('');
  const [heroStat2Label, setHeroStat2Label] = useState('');
  const [heroStat3Num, setHeroStat3Num] = useState('');
  const [heroStat3Label, setHeroStat3Label] = useState('');

  // Why Choose Us Features
  const [feat1Title, setFeat1Title] = useState('');
  const [feat1Desc, setFeat1Desc] = useState('');
  const [feat2Title, setFeat2Title] = useState('');
  const [feat2Desc, setFeat2Desc] = useState('');
  const [feat3Title, setFeat3Title] = useState('');
  const [feat3Desc, setFeat3Desc] = useState('');

  // Real counts from API
  const [realCustomers, setRealCustomers] = useState<number | null>(null);
  const [realProducts, setRealProducts] = useState<number | null>(null);
  const [realOrders, setRealOrders] = useState<number | null>(null);

  useEffect(() => {
    fetchSettings();
    fetchRealStats();
  }, []);

  const fetchRealStats = async () => {
    try {
      const [prodRes, custRes, ordRes] = await Promise.all([
        productsApi.getAll({ limit: 1 }),
        customersApi.getAll({ limit: 1 }),
        ordersApi.getAll({ limit: 1 }),
      ]);
      if (prodRes?.meta?.total !== undefined) setRealProducts(prodRes.meta.total);
      else if (Array.isArray(prodRes?.data)) setRealProducts(prodRes.data.length);
      if (custRes?.meta?.total !== undefined) setRealCustomers(custRes.meta.total);
      else if (Array.isArray(custRes?.data)) setRealCustomers(custRes.data.length);
      if (ordRes?.meta?.total !== undefined) setRealOrders(ordRes.meta.total);
      else if (Array.isArray(ordRes?.data)) setRealOrders(ordRes.data.length);
    } catch (e) {
      // silently fail, not critical
    }
  };

  const fetchSettings = async () => {
    try {
      setIsLoading(true);
      const res = await api.store.getSettings();
      if (res.success && res.data) {
        const data = res.data;
        setStore(data);

        // Map Top Level fields
        setName(data.name || '');
        setSlug(data.slug || '');
        setDescription(data.description || '');
        setLogo(data.logo || '');
        setCoverImage(data.cover_image || '');
        setEmail(data.email || '');
        setPhone(data.phone || '');

        // Parse settings JSON
        let parsedSettings = data.settings || {};
        if (typeof parsedSettings === 'string') {
          try {
            parsedSettings = JSON.parse(parsedSettings);
          } catch (e) {
            parsedSettings = {};
          }
        }

        setFavicon(parsedSettings.favicon || '');
        setPrimaryColor(parsedSettings.primaryColor || '#0d9488');
        setSecondaryColor(parsedSettings.secondaryColor || '#f59e0b');
        setFont(parsedSettings.font || 'tajawal');
        setActiveTheme(parsedSettings.themeId || '1');

        setHeroTitle(parsedSettings.heroTitle || '');
        setHeroSubtitle(parsedSettings.heroSubtitle || '');
        setBadgeText(parsedSettings.badgeText || '');

        setAboutTitle(parsedSettings.aboutTitle || '');
        setAboutSubtitle(parsedSettings.aboutSubtitle || '');
        setAboutStory(parsedSettings.aboutStory || '');
        setAboutMission(parsedSettings.aboutMission || '');
        setAboutVision(parsedSettings.aboutVision || '');

        setContactTitle(parsedSettings.contactTitle || '');
        setContactSubtitle(parsedSettings.contactSubtitle || '');
        setWorkingHours(parsedSettings.workingHours || '');

        setStatCustomers(parsedSettings.statCustomers || '');
        setStatProducts(parsedSettings.statProducts || '');
        setStatYears(parsedSettings.statYears || '');
        setStatOrders(parsedSettings.statOrders || '');

        setHeroStat1Num(parsedSettings.heroStat1Num || '');
        setHeroStat1Label(parsedSettings.heroStat1Label || '');
        setHeroStat2Num(parsedSettings.heroStat2Num || '');
        setHeroStat2Label(parsedSettings.heroStat2Label || '');
        setHeroStat3Num(parsedSettings.heroStat3Num || '');
        setHeroStat3Label(parsedSettings.heroStat3Label || '');

        setFeat1Title(parsedSettings.feat1Title || '');
        setFeat1Desc(parsedSettings.feat1Desc || '');
        setFeat2Title(parsedSettings.feat2Title || '');
        setFeat2Desc(parsedSettings.feat2Desc || '');
        setFeat3Title(parsedSettings.feat3Title || '');
        setFeat3Desc(parsedSettings.feat3Desc || '');
      }
    } catch (error) {
      console.error('Failed to load store settings:', error);
      toast.error('حدث خطأ أثناء تحميل بيانات المتجر');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Auto-fix slug formatting
    const formattedSlug = slug.toLowerCase().replace(/[^a-z0-9\-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');

    if (!formattedSlug) {
      toast.error('رابط المتجر مطلوب ولا يمكن أن يكون فارغاً');
      return;
    }

    setIsSaving(true);
    try {
      // Current settings from DB, merged with new customization settings
      let parsedSettings = store?.settings || {};
      if (typeof parsedSettings === 'string') {
        try { parsedSettings = JSON.parse(parsedSettings) } catch (e) { }
      }

      const updatedSettings = {
        ...parsedSettings,
        favicon,
        primaryColor,
        secondaryColor,
        font,
        themeId: activeTheme,
        heroTitle,
        heroSubtitle,
        badgeText,
        aboutTitle,
        aboutSubtitle,
        aboutStory,
        aboutMission,
        aboutVision,
        contactTitle,
        contactSubtitle,
        workingHours,
        statCustomers,
        statProducts,
        statYears,
        statOrders,
        heroStat1Num,
        heroStat1Label,
        heroStat2Num,
        heroStat2Label,
        heroStat3Num,
        heroStat3Label,
        feat1Title,
        feat1Desc,
        feat2Title,
        feat2Desc,
        feat3Title,
        feat3Desc,
      };

      const payload = {
        name,
        slug: formattedSlug,
        description,
        email,
        phone,
        logo,
        cover_image,
        settings: updatedSettings
      };

      const res = await api.store.updateSettings(payload);
      if (res.success) {
        setSlug(formattedSlug); // update local state with cleaned slug
        toast.success('تم حفظ التخصيص بنجاح!');
      }
    } catch (error: any) {
      toast.error(error.message || 'حدث خطأ أثناء حفظ الإعدادات');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">تخصيص المتجر</h1>
          <p className="text-gray-500 dark:text-gray-400">
            أدِر معلومات متجرك، رابط الوصول الخاص بك، والألوان والثيمات في مكان واحد.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => navigate('/store-editor')}
            variant="outline"
            className="border-teal-600 text-teal-600 hover:bg-teal-50 gap-2 px-6 shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            المحرر المرئي (جديد)
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="bg-blue-600 hover:bg-blue-700 gap-2 px-8 shadow-sm">
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            حفظ التغييرات
          </Button>
        </div>
      </div>

      <Tabs defaultValue="info" className="w-full">
        <TabsList className="grid w-full lg:w-[940px] grid-cols-5">
          <TabsTrigger value="info" className="gap-2">
            <Store className="w-4 h-4" />
            <span className="hidden sm:inline">معلومات المتجر</span>
          </TabsTrigger>
          <TabsTrigger value="content" className="gap-2">
            <Type className="w-4 h-4" />
            <span className="hidden sm:inline">محتوى الواجهة</span>
          </TabsTrigger>
          <TabsTrigger value="features" className="gap-2">
            <Star className="w-4 h-4" />
            <span className="hidden sm:inline">الإحصائيات والمميزات</span>
          </TabsTrigger>
          <TabsTrigger value="pages" className="gap-2">
            <Layout className="w-4 h-4" />
            <span className="hidden sm:inline">صفحات المتجر</span>
          </TabsTrigger>
          <TabsTrigger value="visuals" className="gap-2">
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">الهوية البصرية</span>
          </TabsTrigger>
        </TabsList>

        {/* --- Tab 1: Info & Link --- */}
        <TabsContent value="info" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LinkIcon className="w-5 h-5 text-gray-500" />
                رابط المتجر الأساسي
              </CardTitle>
              <CardDescription>
                هذا هو الرابط المميز لمتجرك، سيتم استخدامه للوصول إلى المتجر من قبل العملاء. (استخدم أحرف إنجليزية وأرقام فقط)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex bg-gray-50 dark:bg-gray-900 border rounded-lg overflow-hidden flex-row-reverse shadow-sm">
                <Input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="border-none bg-transparent rounded-none focus-visible:ring-0 px-4 flex-1 font-mono text-left"
                  dir="ltr"
                  placeholder="my-awesome-store"
                />
                <div className="flex items-center px-4 bg-gray-100 dark:bg-gray-800 text-gray-500 border-r text-sm font-mono border-l-0" dir="ltr">
                  {window.location.origin}/store/
                </div>
              </div>
              {slug && (
                <a
                  href={`/store/${slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm text-teal-600 hover:text-teal-700 font-medium hover:underline transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  زيارة المتجر
                </a>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5 text-gray-500" />
                المعلومات العامة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>اسم المتجر (يظهر للعملاء)</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: متجر السعادة"
                  />
                </div>
                <div className="space-y-2">
                  <Label>البريد الإلكتروني التجاري</Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@mystore.com"
                    dir="ltr"
                    className="text-right"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>وصف قصير للمتجر</Label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full flex min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="وصف جذاب للمتجر يجذب عملائك..."
                />
              </div>
              <div className="space-y-2 max-w-sm">
                <Label>رقم هاتف التواصل</Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 5X XXX XXXX"
                  dir="ltr"
                  className="text-right"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-gray-500" />
                الصور وشعار المتجر
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Logo */}
                <div className="space-y-3">
                  <Label className="block font-semibold">شعار المتجر (Logo)</Label>
                  <div className="flex gap-4 items-start">
                    <div className="w-24 h-24 shrink-0 bg-gray-50 dark:bg-gray-900 border rounded-xl flex items-center justify-center p-2 overflow-hidden">
                      {logo ? (
                        <img src={logo} alt="Logo preview" className="max-w-full max-h-full object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400">لا يوجد</span>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <Input
                        value={logo}
                        onChange={(e) => setLogo(e.target.value)}
                        placeholder="https://example.com/logo.png"
                        dir="ltr"
                        className="text-right text-sm"
                      />
                      <label className="flex items-center gap-2 cursor-pointer text-sm text-blue-600 hover:text-blue-700 font-medium">
                        {uploadingField === 'logo' ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                        رفع من الجهاز
                        <input type="file" className="hidden" accept="image/*" disabled={uploadingField !== null}
                          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f, 'logo'); e.target.value = ''; }} />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Cover Image */}
                <div className="space-y-3">
                  <Label className="block font-semibold">صورة الغلاف / الهيرو (Cover)</Label>
                  <p className="text-xs text-gray-500">تُستخدم في خلفية الصفحة الرئيسية.</p>
                  <div className="flex gap-4 items-start">
                    <div className="w-24 h-16 shrink-0 bg-gray-50 dark:bg-gray-900 border rounded-xl flex items-center justify-center overflow-hidden">
                      {cover_image ? (
                        <img src={cover_image} alt="Cover preview" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[10px] text-gray-400">لا يوجد</span>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <Input
                        value={cover_image}
                        onChange={(e) => setCoverImage(e.target.value)}
                        placeholder="https://example.com/cover.jpg"
                        dir="ltr"
                        className="text-right text-sm"
                      />
                      <label className="flex items-center gap-2 cursor-pointer text-sm text-blue-600 hover:text-blue-700 font-medium">
                        {uploadingField === 'cover_image' ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                        رفع من الجهاز
                        <input type="file" className="hidden" accept="image/*" disabled={uploadingField !== null}
                          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f, 'cover_image'); e.target.value = ''; }} />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Favicon */}
                <div className="space-y-3">
                  <Label className="block font-semibold">أيقونة المتجر (Favicon)</Label>
                  <div className="flex gap-4 items-start">
                    <div className="w-16 h-16 shrink-0 bg-gray-50 dark:bg-gray-900 border rounded-xl flex items-center justify-center p-2 overflow-hidden">
                      {favicon ? (
                        <img src={favicon} alt="Favicon preview" className="max-w-full max-h-full object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400">لا يوجد</span>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <Input
                        value={favicon}
                        onChange={(e) => setFavicon(e.target.value)}
                        placeholder="https://example.com/favicon.png"
                        dir="ltr"
                        className="text-right text-sm"
                      />
                      <label className="flex items-center gap-2 cursor-pointer text-sm text-blue-600 hover:text-blue-700 font-medium">
                        {uploadingField === 'favicon' ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                        رفع من الجهاز
                        <input type="file" className="hidden" accept="image/*" disabled={uploadingField !== null}
                          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f, 'favicon'); e.target.value = ''; }} />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- Tab: Content --- */}
        <TabsContent value="content" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="w-5 h-5 text-gray-500" />
                محتوى ونصوص الصفحة الرئيسية (Hero)
              </CardTitle>
              <CardDescription>
                قم بتغيير النصوص الترحيبية والوصف الذي يظهر للعملاء في واجهة المتجر الرئيسية.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>عنوان الواجهة الرئيسي (Hero Title)</Label>
                <Input
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  placeholder="مثال: اكتشف أفضل المنتجات لدينا"
                />
              </div>
              <div className="space-y-2">
                <Label>النص الفرعي / الوصف (Hero Subtitle)</Label>
                <textarea
                  value={heroSubtitle}
                  onChange={(e) => setHeroSubtitle(e.target.value)}
                  className="w-full flex min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="استمتع بتجربة تسوق فريدة..."
                />
              </div>
              <div className="space-y-2 max-w-sm">
                <Label>نص الشارة العلوية (Badge Text)</Label>
                <Input
                  value={badgeText}
                  onChange={(e) => setBadgeText(e.target.value)}
                  placeholder="مثال: خصم 50% بمناسبة الافتتاح!"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- Tab: Pages (About & Contact) --- */}
        <TabsContent value="pages" className="mt-6 space-y-6">
          {/* About Page */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5 text-gray-500" />
                صفحة "عن المتجر"
              </CardTitle>
              <CardDescription>تخصيص محتوى صفحة عن متجرك التي يراها العملاء.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>عنوان الصفحة</Label>
                  <Input value={aboutTitle} onChange={(e) => setAboutTitle(e.target.value)} placeholder="عن متجر ..." />
                </div>
                <div className="space-y-2">
                  <Label>عنوان فرعي / وصف مختصر</Label>
                  <Input value={aboutSubtitle} onChange={(e) => setAboutSubtitle(e.target.value)} placeholder="نبذة جذابة عن متجرك" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>قصة المتجر (كيف بدأتم)</Label>
                <textarea
                  value={aboutStory}
                  onChange={(e) => setAboutStory(e.target.value)}
                  className="w-full flex min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="حدّثنا عن بداية متجرك وقصته..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>مهمتنا</Label>
                  <textarea
                    value={aboutMission}
                    onChange={(e) => setAboutMission(e.target.value)}
                    className="w-full flex min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="مهمتنا هي..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>رؤيتنا</Label>
                  <textarea
                    value={aboutVision}
                    onChange={(e) => setAboutVision(e.target.value)}
                    className="w-full flex min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="رؤيتنا هي..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Page */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="w-5 h-5 text-gray-500" />
                صفحة "تواصل معنا"
              </CardTitle>
              <CardDescription>تخصيص محتوى صفحة التواصل. معلومات الاتصال (رقم، بريد، عنوان) تؤخذ من بيانات المتجر أعلاه.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>عنوان الصفحة</Label>
                  <Input value={contactTitle} onChange={(e) => setContactTitle(e.target.value)} placeholder="تواصل مع متجرنا" />
                </div>
                <div className="space-y-2">
                  <Label>ساعات العمل</Label>
                  <Input value={workingHours} onChange={(e) => setWorkingHours(e.target.value)} placeholder="السبت - الخميس: 9ص - 9م" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>وصف صفحة التواصل</Label>
                <textarea
                  value={contactSubtitle}
                  onChange={(e) => setContactSubtitle(e.target.value)}
                  className="w-full flex min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="يسعدنا مساعدتك في أي وقت..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Stats for About Page */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge className="bg-[var(--theme-primary,#0d9488)]/10 text-[var(--theme-primary,#0d9488)] border-none text-xs font-bold px-2 py-0.5">إحصائيات حقيقية</Badge>
                إحصائيات صفحة "عن المتجر"
              </CardTitle>
              <CardDescription>
                حدد الأرقام التي ستظهر في صفحة "عن المتجر". إذا تركت الخانة فارغة، ستُستخدم البيانات الافتراضية. يمكنك رؤية أرقامك الحقيقية أدناه كمرجع.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Real stats banner */}
              <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">عملاؤك الفعليون</p>
                  <p className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    {realCustomers !== null ? realCustomers : '—'}
                  </p>
                </div>
                <div className="text-center border-x border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">منتجاتك الفعلية</p>
                  <p className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    {realProducts !== null ? realProducts : '—'}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">طلباتك الفعلية</p>
                  <p className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    {realOrders !== null ? realOrders : '—'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>
                    عدد العملاء
                    {realCustomers !== null && (
                      <span className="text-xs text-green-600 font-normal mr-2">(الحقيقي: {realCustomers})</span>
                    )}
                  </Label>
                  <Input
                    value={statCustomers}
                    onChange={(e) => setStatCustomers(e.target.value)}
                    placeholder={realCustomers !== null ? `${realCustomers}+` : '500+'}
                    dir="ltr"
                    className="text-right"
                  />
                  <p className="text-xs text-gray-400">اتركه فارغاً لاستخدام الرقم الحقيقي تلقائياً</p>
                </div>

                <div className="space-y-2">
                  <Label>
                    عدد المنتجات
                    {realProducts !== null && (
                      <span className="text-xs text-green-600 font-normal mr-2">(الحقيقي: {realProducts})</span>
                    )}
                  </Label>
                  <Input
                    value={statProducts}
                    onChange={(e) => setStatProducts(e.target.value)}
                    placeholder={realProducts !== null ? `${realProducts}+` : '200+'}
                    dir="ltr"
                    className="text-right"
                  />
                  <p className="text-xs text-gray-400">اتركه فارغاً لاستخدام الرقم الحقيقي تلقائياً</p>
                </div>

                <div className="space-y-2">
                  <Label>سنوات الخبرة</Label>
                  <Input
                    value={statYears}
                    onChange={(e) => setStatYears(e.target.value)}
                    placeholder="3+"
                    dir="ltr"
                    className="text-right"
                  />
                </div>

                <div className="space-y-2">
                  <Label>
                    عدد الطلبات المنجزة
                    {realOrders !== null && (
                      <span className="text-xs text-green-600 font-normal mr-2">(الحقيقي: {realOrders})</span>
                    )}
                  </Label>
                  <Input
                    value={statOrders}
                    onChange={(e) => setStatOrders(e.target.value)}
                    placeholder={realOrders !== null ? `${realOrders}+` : '1000+'}
                    dir="ltr"
                    className="text-right"
                  />
                  <p className="text-xs text-gray-400">اتركه فارغاً لاستخدام الرقم الحقيقي تلقائياً</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        {/* --- Tab 4: Homepage Stats & Features --- */}
        <TabsContent value="features" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Check className="w-5 h-5 text-gray-500" />
                إحصائيات الثقة (في الهيدر)
              </CardTitle>
              <CardDescription>
                هذه الإحصائيات تظهر في الجزء العلوي من الصفحة الرئيسية تحت زر "تسوق الآن".
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4 p-4 border rounded-2xl bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800">
                  <Label>الإحصائية الأولى</Label>
                  <Input value={heroStat1Num} onChange={(e) => setHeroStat1Num(e.target.value)} placeholder="مثلاً: 100%" />
                  <Input value={heroStat1Label} onChange={(e) => setHeroStat1Label(e.target.value)} placeholder="مثلاً: ضمان الجودة" />
                </div>
                <div className="space-y-4 p-4 border rounded-2xl bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800">
                  <Label>الإحصائية الثانية</Label>
                  <Input value={heroStat2Num} onChange={(e) => setHeroStat2Num(e.target.value)} placeholder="مثلاً: 24/7" />
                  <Input value={heroStat2Label} onChange={(e) => setHeroStat2Label(e.target.value)} placeholder="مثلاً: دعم متواصل" />
                </div>
                <div className="space-y-4 p-4 border rounded-2xl bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800">
                  <Label>الإحصائية الثالثة</Label>
                  <Input value={heroStat3Num} onChange={(e) => setHeroStat3Num(e.target.value)} placeholder="مثلاً: آمن" />
                  <Input value={heroStat3Label} onChange={(e) => setHeroStat3Label(e.target.value)} placeholder="مثلاً: دفع مؤمن" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-gray-500" />
                مميزات المتجر (لماذا تختارنا)
              </CardTitle>
              <CardDescription>
                ثلاث مميزات تظهر في منتصف الصفحة الرئيسية لتعزيز ثقة العميل.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: feat1Title, setT: setFeat1Title, desc: feat1Desc, setD: setFeat1Desc, label: 'الميزة الأولى' },
                  { title: feat2Title, setT: setFeat2Title, desc: feat2Desc, setD: setFeat2Desc, label: 'الميزة الثانية' },
                  { title: feat3Title, setT: setFeat3Title, desc: feat3Desc, setD: setFeat3Desc, label: 'الميزة الثالثة' },
                ].map((f, i) => (
                  <div key={i} className="p-6 border rounded-2xl space-y-4">
                    <Label className="font-bold text-teal-600">{f.label}</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>العنوان</Label>
                        <Input value={f.title} onChange={(e) => f.setT(e.target.value)} placeholder="عنوان الميزة" />
                      </div>
                      <div className="space-y-2">
                        <Label>الوصف</Label>
                        <textarea
                          value={f.desc}
                          onChange={(e) => f.setD(e.target.value)}
                          placeholder="وصف مختصر للميزة"
                          className="w-full rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 py-3 text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-teal-500/20 shadow-inner"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>


        {/* --- Tab 2: Visuals --- */}
        <TabsContent value="visuals" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-gray-500" />
                الألوان والخطوط (الهوية البصرية)
              </CardTitle>
              <CardDescription>
                اختر الألوان التي تمثل هويتك التجارية. ستنعكس هذه الألوان على المتجر.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-base">اللون الأساسي المتجر</Label>
                  <p className="text-sm text-gray-500 mb-2">للأزرار الرئيسية والهيدر</p>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-14 h-14 rounded-full overflow-hidden cursor-pointer shadow-sm border-2 border-white"
                    />
                    <Input
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="font-mono max-w-[120px]"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-base">اللون الثانوي</Label>
                  <p className="text-sm text-gray-500 mb-2">للتلميحات والتنبيهات</p>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="w-14 h-14 rounded-full overflow-hidden cursor-pointer shadow-sm border-2 border-white"
                    />
                    <Input
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="font-mono max-w-[120px]"
                      dir="ltr"
                    />
                  </div>
                </div>
              </div>

              <hr className="border-gray-100 dark:border-gray-800" />

              <div className="space-y-4">
                <Label className="text-base flex items-center gap-2">
                  <Type className="w-5 h-5" />
                  خطوط المتجر
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {fontOptions.map((f) => (
                    <div
                      key={f.id}
                      onClick={() => setFont(f.id)}
                      className={`cursor-pointer p-5 border rounded-xl transition-all ${font === f.id
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/10 ring-1 ring-blue-600 shadow-sm'
                        : 'border-gray-200 hover:border-blue-300 dark:border-gray-800 dark:hover:border-gray-700'
                        }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold">{f.name}</span>
                        {font === f.id && <Check className="w-5 h-5 text-blue-600" />}
                      </div>
                      <p className="text-lg opacity-80" style={{ fontFamily: f.id }}>
                        {f.sample}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Preview Elements */}
              <div className="p-6 border border-dashed rounded-2xl bg-gray-50/50 dark:bg-gray-900/50 mt-8">
                <p className="text-sm text-gray-500 mb-6 font-medium">معاينة حية للمكونات</p>
                <div className="flex flex-wrap items-center gap-6" style={{ fontFamily: font }}>
                  <button
                    className="px-6 py-2.5 rounded-full text-white font-bold transition-opacity hover:opacity-90 shadow-md"
                    style={{ backgroundColor: primaryColor }}
                  >
                    زر رئيسي
                  </button>
                  <button
                    className="px-6 py-2.5 rounded-full text-white font-bold transition-opacity hover:opacity-90 shadow-md"
                    style={{ backgroundColor: secondaryColor }}
                  >
                    زر الإضافة للسلة
                  </button>
                  <div className="font-bold text-xl" style={{ color: primaryColor }}>
                    عنوان رئيسي
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>


      </Tabs>
    </div>
  );
}
