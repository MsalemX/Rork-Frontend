import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Save, 
  ChevronRight, 
  Monitor, 
  Smartphone, 
  Eye, 
  Undo, 
  Loader2, 
  Home, 
  Info, 
  PhoneCall, 
  Check, 
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import api, { publicStoreApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';

// Import Store Components
import ClassicTemplate from './store/templates/ClassicTemplate';
import StoreAboutPage from './store/StoreAboutPage';
import StoreContactPage from './store/StoreContactPage';

export default function StoreVisualEditor() {
  const { adminUser } = useAuth();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState<'home' | 'about' | 'contact'>('home');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [storeData, setStoreData] = useState<any>(null);
  const [customSettings, setCustomSettings] = useState<any>({});
  
  // Real stats for the views
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetchEditorData();
  }, []);

  const fetchEditorData = async () => {
    try {
      setIsLoading(true);
      const res = await api.store.getSettings();
      if (res.success && res.data) {
        setStoreData(res.data);
        let settings = res.data.settings || {};
        if (typeof settings === 'string') {
          try { settings = JSON.parse(settings); } catch (e) { settings = {}; }
        }
        setCustomSettings(settings);
        
        // Fetch public data for preview
        const slug = res.data.slug;
        const [prodRes, catRes] = await Promise.all([
          publicStoreApi.getProducts(slug),
          publicStoreApi.getCategories(slug)
        ]);
        if (prodRes.success) setProducts(prodRes.data);
        if (catRes.success) setCategories(catRes.data);
      }
    } catch (error) {
      console.error('Failed to fetch editor data', error);
      toast.error('فشل تحميل بيانات المحرر');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInlineSave = (id: string, value: string) => {
    setCustomSettings((prev: any) => ({
      ...prev,
      [id]: value
    }));
    toast.info(`تم تعديل ${id} مؤقتاً... اضغط حفظ لاعتماده`, { duration: 1000 });
  };

  // Special handle for image since it's at top level but also in settings
  const handleImageSave = (id: string, value: string) => {
    if (id === 'logo' || id === 'cover_image') {
       setStoreData((prev: any) => ({ ...prev, [id]: value }));
    }
    setCustomSettings((prev: any) => ({ ...prev, [id]: value }));
  };

  const saveToBackend = async () => {
    setIsSaving(true);
    try {
      const payload = {
        name: storeData.name,
        slug: storeData.slug,
        description: storeData.description,
        email: storeData.email,
        phone: storeData.phone,
        logo: storeData.logo,
        cover_image: storeData.cover_image,
        settings: customSettings
      };

      const res = await api.store.updateSettings(payload);
      if (res.success) {
        toast.success('تم حفظ جميع التعديلات بنجاح!');
      }
    } catch (error) {
       toast.error('فشل حفظ التغييرات');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">جاري تجهيز بيئة التعديل المباشر...</p>
        </div>
      </div>
    );
  }

  const renderActivePage = () => {
    const commonProps = {
      store: storeData,
      slug: storeData?.slug,
      settings: customSettings,
      editMode: true,
      onSave: (id: string, val: string) => {
        if (id === 'logo' || id === 'cover_image') handleImageSave(id, val);
        else handleInlineSave(id, val);
      }
    };

    switch (activePage) {
      case 'home':
        return (
          <ClassicTemplate 
            {...commonProps}
            products={products}
            categories={categories}
            addToCart={() => {}} 
          />
        );
      case 'about':
        return <StoreAboutPage {...commonProps} />;
      case 'contact':
        return <StoreContactPage {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-100 dark:bg-gray-950 flex flex-col z-[100]" dir="rtl">
      {/* Top Header */}
      <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 shrink-0 shadow-sm">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/store-customization')} className="gap-2">
            <ArrowLeft className="w-4 h-4 ml-1" />
            العودة للوحة التحكم
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
              E
            </div>
            <div>
              <p className="text-sm font-bold leading-none">المحرر المرئي</p>
              <p className="text-[10px] text-gray-500">جاري تعديل: {activePage === 'home' ? 'الصفحة الرئيسية' : activePage === 'about' ? 'من نحن' : 'تواصل معنا'}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Device Switcher */}
          <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)} className="bg-gray-100 dark:bg-gray-800 p-1 rounded-xl hidden md:flex">
             <TabsList className="bg-transparent">
                <TabsTrigger value="desktop" className="rounded-lg px-3 h-8"><Monitor className="w-4 h-4" /></TabsTrigger>
                <TabsTrigger value="mobile" className="rounded-lg px-3 h-8"><Smartphone className="w-4 h-4" /></TabsTrigger>
             </TabsList>
          </Tabs>

          <Button 
            onClick={saveToBackend} 
            disabled={isSaving}
            className="bg-teal-600 hover:bg-teal-700 text-white gap-2 px-6 rounded-xl shadow-lg shadow-teal-600/20"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            حفظ التغييرات
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar (Navigator) */}
        <aside className="w-64 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 p-4 space-y-6 hidden lg:block overflow-y-auto shrink-0">
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">صفحات المتجر</h3>
            <nav className="space-y-1">
              {[
                { id: 'home', label: 'الصفحة الرئيسية', icon: Home },
                { id: 'about', label: 'عن المتجر (من نحن)', icon: Info },
                { id: 'contact', label: 'تواصل معنا', icon: PhoneCall },
              ].map(page => (
                <button
                  key={page.id}
                  onClick={() => setActivePage(page.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activePage === page.id 
                    ? 'bg-teal-600 text-white shadow-md' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                >
                  <page.icon className={`w-4 h-4 ${activePage === page.id ? 'text-white' : ''}`} />
                  <span className="font-bold text-sm">{page.label}</span>
                  {activePage === page.id && <ChevronRight className="w-4 h-4 mr-auto rotate-180" />}
                </button>
              ))}
            </nav>
          </div>

          <Separator className="bg-gray-100 dark:bg-gray-800" />

          <div className="bg-teal-50 dark:bg-teal-900/10 p-4 rounded-2xl border border-teal-100 dark:border-teal-900/30">
             <h4 className="text-xs font-bold text-teal-700 dark:text-teal-400 mb-2 flex items-center gap-1">
               <Eye className="w-3 h-3" /> تعليمات التعديل
             </h4>
             <p className="text-[11px] text-teal-600/80 leading-relaxed">
               قم بالمرور فوق أي نص تريد تعديله واضغط على زر التعديل، أو اضغط على أي صورة لتغييرها. لا تنسى الضغط على "حفظ" في الأعلى.
             </p>
          </div>
        </aside>

        {/* Viewport Area */}
        <main className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-950 p-4 lg:p-10 flex flex-col items-center">
            {/* Simulation Window */}
            <div 
              className={`bg-white dark:bg-black shadow-2xl transition-all duration-500 overflow-hidden relative
                ${viewMode === 'desktop' ? 'w-full max-w-7xl rounded-2xl min-h-[1000px]' : 'w-[400px] rounded-[3rem] border-[12px] border-gray-900 h-[800px]'}
              `}
            >
               {/* Mobile camera hole */}
               {viewMode === 'mobile' && (
                 <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 flex justify-center items-center z-[60]">
                    <div className="w-20 h-4 bg-black rounded-full" />
                 </div>
               )}

               <div className={`w-full h-full overflow-y-auto overflow-x-hidden ${viewMode === 'mobile' ? 'mt-6' : ''}`}>
                  {renderActivePage()}
               </div>
            </div>
        </main>
      </div>
    </div>
  );
}
