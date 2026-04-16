import { useState, useEffect } from 'react';
import {
  CreditCard,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Zap,
  Sparkles,
  Building2,
  Users,
  Store,
  ArrowUpRight,
  Loader2,
  Search,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  ExternalLink,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import api from '@/services/api';
import { toast } from 'sonner';

// ─── Constants & Types ────────────────────────────────────────────────────────

const PLAN_ICONS: Record<string, any> = {
  basic: Zap,
  pro: Sparkles,
  enterprise: Building2,
};

const PLAN_COLORS: Record<string, string> = {
  basic: 'text-blue-500 bg-blue-50',
  pro: 'text-purple-500 bg-purple-50',
  enterprise: 'text-amber-500 bg-amber-50',
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SubscriptionsPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [recentSubscriptions, setRecentSubscriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    active: 0,
    trial: 0,
    revenue: 0,
    expired: 0
  });

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      // Fetch plans, subscriptions and dashboard stats for real numbers
      const [plansRes, subsRes, statsRes] = await Promise.all([
        api.plans.getAll(),
        api.admin.subscriptions.getAll(),
        api.admin.getDashboardStats()
      ]);

      if (plansRes.success) {
        setPlans(plansRes.data || []);
      }

      if (subsRes.success) {
        setRecentSubscriptions(subsRes.data || []);
      }

      if (statsRes.success && statsRes.data?.subscriptions) {
        const s = statsRes.data.subscriptions;
        setStats({
          active: s.active,
          trial: s.trial || 0,
          revenue: s.revenue,
          expired: s.total - s.active
        });
      }
    } catch (error) {
      console.error('Failed to fetch data', error);
      toast.error('فشل تحميل بيانات الاشتراكات');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleAddNewPlan = () => {
    setEditingPlan(null);
    setIsEditDialogOpen(true);
  };

  const handleEditPlan = (plan: any) => {
    setEditingPlan(plan);
    setIsEditDialogOpen(true);
  };

  const handleDeletePlan = async (id: number | string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الباقة؟ لا يمكن التراجع عن هذا الإجراء.')) return;
    
    try {
      setLoading(true);
      const res = await api.admin.plans.delete(id);
      if (res.success) {
        toast.success('تم حذف الباقة بنجاح');
        fetchPlans();
      }
    } catch (error) {
      toast.error('فشل حذف الباقة');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      price_monthly: Number(formData.get('price_monthly')),
      price_yearly: Number(formData.get('price_yearly')),
      description: formData.get('description'),
      is_active: true,
      limits: {
        products: Number(formData.get('product_limit')),
      },
    };

    try {
      setLoading(true);
      let res;
      if (editingPlan) {
        res = await api.admin.plans.update(editingPlan.id, data);
      } else {
        res = await api.admin.plans.create(data);
      }

      if (res?.success) {
        toast.success(editingPlan ? 'تم تحديث الباقة بنجاح' : 'تمت إضافة الباقة بنجاح');
        setIsEditDialogOpen(false);
        fetchPlans();
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء حفظ البيانات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 fade-in" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">إدارة باقات الاشتراك</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">
            تحكم في الأسعار، المميزات، والخطط المتاحة للتجار
          </p>
        </div>
        <Button className="bg-[#0d9488] hover:bg-[#0f766e] gap-2" onClick={handleAddNewPlan}>
          <Plus className="w-4 h-4 ml-2" />
          إضافة باقة جديدة
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.active}</p>
                <p className="text-xs text-gray-500">اشتراكات نشطة</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.revenue.toLocaleString()} ر.س</p>
                <p className="text-xs text-gray-500">الإيراد الشهري</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.trial}</p>
                <p className="text-xs text-gray-500">فترة تجريبية</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.expired}</p>
                <p className="text-xs text-gray-500">منتهية الصلاحية</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plans List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 flex justify-center py-20">
             <Loader2 className="w-10 h-10 animate-spin text-[#0d9488]" />
          </div>
        ) : plans.map((plan) => {
          const Icon = PLAN_ICONS[plan.slug] || Zap;
          const colorClass = PLAN_COLORS[plan.slug] || 'text-gray-500 bg-gray-50';
          
          return (
            <Card key={plan.id} className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${plan.is_popular ? 'border-[#0d9488] shadow-md shadow-emerald-50' : ''}`}>
              {plan.is_popular && (
                <div className="absolute top-0 right-0 p-1 bg-[#0d9488] text-white">
                   <StarIcon />
                </div>
              )}
              
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className={`w-10 h-10 rounded-xl ${colorClass} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                       <DropdownMenuItem onClick={() => handleEditPlan(plan)}>
                          <Edit className="w-4 h-4 ml-2" /> تعديل
                       </DropdownMenuItem>
                       {plan.slug !== 'free' && (
                         <DropdownMenuItem className="text-red-500" onClick={() => handleDeletePlan(plan.id)}>
                            <Trash2 className="w-4 h-4 ml-2" /> حذف
                         </DropdownMenuItem>
                       )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-4">
                  <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                  <CardDescription className="uppercase text-[10px] font-bold tracking-widest mt-1">
                    {plan.slug}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div>
                   <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black">{plan.price_monthly}</span>
                      <span className="text-gray-400 text-sm">ر.س / شهر</span>
                   </div>
                   <p className="text-xs text-gray-400 mt-1">أو {plan.price_yearly} ر.س / سنة</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-50">
                   <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">المشتركون النشطون</span>
                      <span className="font-bold flex items-center gap-1">
                        <Users className="w-3 h-3" /> {plan.subscriptions_count || 0}
                      </span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">المنتجات المسموحة</span>
                      <span className="font-bold">
                        {(() => {
                          const limits = typeof plan.limits === 'string' ? JSON.parse(plan.limits) : plan.limits;
                          const productLimit = limits?.products ?? 0;
                          return productLimit === -1 ? 'غير محدود' : productLimit.toLocaleString();
                        })()}
                      </span>
                   </div>
                </div>

                <Button variant="outline" className="w-full border-gray-100 dark:border-gray-700 hover:bg-gray-50" onClick={() => handleEditPlan(plan)}>
                  تعديل المميزات والأسعار
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Subscriptions Preview Table */}
      <Card className="border-none shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>أحدث الاشتراكات</CardTitle>
              <CardDescription>قائمة بآخر المتاجر التي قامت بالاشتراك أو التجديد</CardDescription>
            </div>
            <div className="relative w-64">
               <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
               <Input placeholder="البحث عن متجر..." className="pr-10 h-9" />
            </div>
        </CardHeader>
        <CardContent className="p-0">
           <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="px-6 py-3">المتجر</th>
                    <th className="px-6 py-3">الباقة</th>
                    <th className="px-6 py-3">الحالة</th>
                    <th className="px-6 py-3">تاريخ الانتهاء</th>
                    <th className="px-6 py-3">القيمة</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {recentSubscriptions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                         <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-400">
                            {sub.store?.name?.[0] || 'S'}
                         </div>
                         <span className="font-medium text-sm">{sub.store?.name || 'غير معروف'}</span>
                      </td>
                      <td className="px-6 py-4">
                         <Badge variant="outline" className="font-normal">{sub.plan?.name}</Badge>
                      </td>
                      <td className="px-6 py-4">
                         {sub.status === 'active' ? (
                           <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" /> نشط
                           </span>
                         ) : sub.status === 'trial' ? (
                           <span className="flex items-center gap-1.5 text-xs text-blue-600 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" /> تجريبي
                           </span>
                         ) : (
                           <span className="flex items-center gap-1.5 text-xs text-amber-600 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-600" /> {sub.status}
                           </span>
                         )}
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500 whitespace-nowrap">
                         {sub.ends_at ? new Date(sub.ends_at).toLocaleDateString('ar-SA') : '-'}
                      </td>
                      <td className="px-6 py-4 font-bold text-sm">
                         {sub.plan?.price_monthly || 0} ر.س
                      </td>
                      <td className="px-6 py-4 text-left">
                         <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <ExternalLink className="w-3.5 h-3.5" />
                         </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </div>
        </CardContent>
      </Card>

      {/* Simple Edit Dialog (Placeholder Logic) */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
             <DialogTitle>{editingPlan ? `تعديل باقة: ${editingPlan.name}` : 'إضافة باقة جديدة'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSavePlan} className="space-y-4 pt-4">
             <div className="space-y-2">
                <Label>اسم الباقة</Label>
                <Input name="name" placeholder="مثال: الباقة الفضية" defaultValue={editingPlan?.name} required />
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <Label>السعر الشهري (ر.س)</Label>
                   <Input name="price_monthly" type="number" defaultValue={editingPlan?.price_monthly} required />
                </div>
                <div className="space-y-2">
                   <Label>السعر السنوي (ر.س)</Label>
                   <Input name="price_yearly" type="number" defaultValue={editingPlan?.price_yearly} required />
                </div>
             </div>
             <div className="space-y-2">
                <Label>وصف الباقة</Label>
                <Input name="description" defaultValue={editingPlan?.description || ""} placeholder="وصف موجز للمميزات..." />
             </div>
             <div className="space-y-2">
                <Label>حد المنتجات (أدخل -1 لغير المحدود)</Label>
                <Input 
                  name="product_limit" 
                  type="number" 
                  defaultValue={editingPlan?.limits?.products ?? 20} 
                  required 
                />
             </div>
             <DialogFooter className="pt-4">
                <Button type="submit" disabled={loading} className="w-full bg-[#0d9488] hover:bg-[#0f766e]">
                   {loading ? <Loader2 className="w-4 h-4 ml-2 animate-spin" /> : null}
                   {editingPlan ? 'حفظ التعديلات' : 'إضافة الباقة'}
                </Button>
             </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StarIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
