import { useState, useEffect } from 'react';
import {
  CreditCard,
  Check,
  Zap,
  Sparkles,
  Building2,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Package,
  Star,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import api, { productsApi } from '@/services/api';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

// --- Constants & Types ---

const PLAN_ICONS: Record<string, any> = {
  basic: Zap,
  pro: Sparkles,
  enterprise: Building2,
};

const PLAN_GRADIENTS: Record<string, string> = {
  basic: 'from-blue-500 to-cyan-400',
  pro: 'from-purple-600 to-indigo-500',
  enterprise: 'from-amber-600 to-orange-50',
};

export default function MerchantSubscriptionsPage() {
  const { adminUser: user } = useAuth();
  const [plans, setPlans] = useState<any[]>([]);
  const [currentSubscription, setCurrentSubscription] = useState<any>(null);
  const [productCount, setProductCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [subscribingId, setSubscribingId] = useState<string | number | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const storeId = user?.store?.id;
      
      const [plansRes, currentRes, productsRes] = await Promise.all([
        api.plans.getAll(),
        api.subscriptions.getCurrent(storeId),
        productsApi.getAll({ store_id: storeId, limit: 1 })
      ]);

      if (plansRes.success) {
        setPlans(plansRes.data || []);
      }

      if (currentRes.success) {
        setCurrentSubscription(currentRes.data);
      }

      if (productsRes.success) {
        setProductCount(productsRes.meta?.total || 0);
      }

    } catch (error) {
      console.error('Failed to fetch subscription data', error);
      toast.error('فشل تحميل بيانات الاشتراك');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleSubscribe = async (plan: any, type: 'monthly' | 'yearly' = 'monthly') => {
    try {
      setSubscribingId(plan.id);
      const res = await api.subscriptions.create({
        user_id: user.id,
        plan_id: plan.id,
        store_id: user?.store?.id,
        type: type,
      });

      if (res.success) {
        toast.success(`تم التفعيل بنجاح! أنت الآن في باقة ${plan.name}`);
        fetchData();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'فشل التفعيل');
    } finally {
      setSubscribingId(null);
    }
  };

  if (loading && !plans.length) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  const activePlan = currentSubscription?.plan;
  const productLimit = activePlan?.limits?.products ?? 20; // Default 20
  const isUnlimited = productLimit === -1;
  const usagePercentage = isUnlimited ? 0 : Math.min((productCount / productLimit) * 100, 100);

  return (
    <div className="space-y-8 fade-in" dir="rtl">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0d9488] to-[#14b8a6] p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-black/10 rounded-full blur-2xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">إدارة الاشتراك</h1>
            <p className="text-emerald-50 max-w-md">
              تحكم في باقتك الحالية وتابع استهلاكك للمنتجات والمميزات المتاحة لمتجرك
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-emerald-100 opacity-80 uppercase tracking-wider font-bold">حالة الاشتراك</p>
              <p className="text-xl font-bold">
                {activePlan ? `باقة ${activePlan.name}` : 'الباقة المجانية'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Usage & Current Plan */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-gray-50/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="w-5 h-5 text-[#0d9488]" />
                استهلاك المنتجات
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-4xl font-black">{productCount}</span>
                    <span className="text-gray-500 mr-2">/ {isUnlimited ? '∞' : productLimit} منتج</span>
                  </div>
                  <Badge variant={usagePercentage > 90 ? 'destructive' : 'secondary'} className="rounded-full px-4">
                    {isUnlimited ? 'غير محدود' : `${Math.round(usagePercentage)}% مستخدم`}
                  </Badge>
                </div>
                
                {!isUnlimited && (
                  <div className="space-y-2">
                    <Progress value={usagePercentage} className="h-2.5 bg-gray-100" />
                    {usagePercentage >= 90 && (
                      <p className="text-xs text-red-500 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        لقد اقتربت من الحد الأقصى! يرجى الترقية لإضافة المزيد من المنتجات.
                      </p>
                    )}
                  </div>
                )}

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                  <span className="text-gray-500">بداية الباقة</span>
                  <span className="font-medium">
                    {currentSubscription?.starts_at 
                      ? new Date(currentSubscription.starts_at).toLocaleDateString('ar-SA') 
                      : 'نشطة دائماً'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">موعد التجديد</span>
                  <span className="font-medium">
                    {currentSubscription?.ends_at 
                      ? new Date(currentSubscription.ends_at).toLocaleDateString('ar-SA') 
                      : '-'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-blue-50/30 border-blue-100">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-blue-900">هل تحتاج للمزيد؟</h3>
                  <p className="text-sm text-blue-700/80 mt-1">
                    توفر الباقات الاحترافية مميزات متقدمة مثل الربط بدومين خاص، إحصائيات متقدمة، ودعم فني على مدار الساعة.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Plans Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">اختر الباقة المناسبة لنمو تجارتك</h2>
            <div className="flex bg-gray-100 p-1 rounded-xl">
              <Button variant="ghost" className="rounded-lg text-sm px-4 h-8 bg-white shadow-sm">شهري</Button>
              <Button variant="ghost" className="rounded-lg text-sm px-4 h-8 text-gray-500">سنوي</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan) => {
              const isActive = activePlan?.id === plan.id;
              const Icon = PLAN_ICONS[plan.slug] || Sparkles;
              const isEnterprise = plan.slug === 'enterprise';
              const limits = typeof plan.limits === 'string' ? JSON.parse(plan.limits) : plan.limits;
              const planProductLimit = limits?.products ?? 0;

              return (
                <Card 
                  key={plan.id} 
                  className={`relative flex flex-col transition-all duration-300 ${
                    isActive ? 'ring-2 ring-[#0d9488] shadow-lg scale-[1.02]' : 'hover:shadow-md'
                  }`}
                >
                  {isActive && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0d9488] text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                      <CheckCircle2 className="w-3 h-3" />
                      بقتك المفعلة حالياً
                    </div>
                  )}

                  <CardHeader>
                    <div className="flex justify-between items-start mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${PLAN_GRADIENTS[plan.slug] || 'from-gray-500 to-gray-400'} flex items-center justify-center text-white shadow-inner`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant="outline" className="bg-gray-50 font-bold uppercase tracking-widest text-[10px]">
                        {plan.slug}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-black">{plan.name}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-2">{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black">{plan.price_monthly}</span>
                      <span className="text-gray-400 font-medium">ريال / شهر</span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>حد المنتجات: {planProductLimit === -1 ? 'غير محدود' : `${planProductLimit} منتج`}</span>
                      </div>
                      {plan.features?.slice(0, 5).map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>

                  <div className="p-6 pt-0 mt-auto">
                    <Button 
                      onClick={() => handleSubscribe(plan)}
                      disabled={isActive || subscribingId === plan.id}
                      className={`w-full h-12 font-bold rounded-xl transition-all ${
                        isActive 
                        ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-50 border-emerald-100 cursor-default' 
                        : 'bg-gray-900 hover:bg-gray-800 text-white shadow-md hover:shadow-lg'
                      }`}
                    >
                      {subscribingId === plan.id ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : isActive ? (
                        'نشطة الآن'
                      ) : (
                        'اشترك في هذه الباقة'
                      )}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
