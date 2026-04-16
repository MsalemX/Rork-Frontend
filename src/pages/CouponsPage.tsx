import { useState, useEffect } from 'react';
import {
  Plus,
  Percent,
  Copy,
  Calendar,
  Users,
  ShoppingCart,
  MoreHorizontal,
  Edit,
  Trash2,
  Loader2,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { couponsApi } from '@/services/api';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Coupon {
  id: string;
  code: string;
  description: string;
  type: 'percentage' | 'fixed' | 'free_shipping';
  value: number;
  minPurchase?: number;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
  endDate?: string;
}

const getTypeBadge = (type: string) => {
  const styles: Record<string, string> = {
    percentage: 'bg-blue-100 text-blue-800',
    fixed: 'bg-green-100 text-green-800',
    free_shipping: 'bg-purple-100 text-purple-800',
  };
  const labels: Record<string, string> = {
    percentage: 'نسبة مئوية',
    fixed: 'مبلغ ثابت',
    free_shipping: 'شحن مجاني',
  };
  return (
    <Badge className={styles[type] || 'bg-gray-100'}>
      {labels[type] || type}
    </Badge>
  );
};

export default function CouponsPage() {
  const { adminUser: user } = useAuth();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    description: '',
    type: 'percentage',
    value: '',
    min_order_amount: '',
    usage_limit: '',
    end_date: '',
    is_active: true,
  });

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const storeId = user?.store?.id;
      const response = await couponsApi.getAll(storeId);
      if (response.success && Array.isArray(response.data)) {
        setCoupons(response.data.map((c: any) => ({
          id: String(c.id),
          code: c.code,
          description: c.description || '',
          type: c.type,
          value: c.value,
          minPurchase: c.min_order_amount,
          usageLimit: c.usage_limit,
          usageCount: c.usage_count || 0,
          isActive: Boolean(c.is_active),
          endDate: c.end_date,
        })));
      } else {
        setCoupons([]);
      }
    } catch (error) {
      console.error('Error fetching coupons:', error);
      toast.error('فشل في جلب الكوبونات');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);
    try {
      await couponsApi.create({
        ...formData,
        value: Number(formData.value),
        min_order_amount: formData.min_order_amount ? Number(formData.min_order_amount) : null,
        usage_limit: formData.usage_limit ? Number(formData.usage_limit) : null,
        end_date: formData.end_date || null,
        store_id: user?.store?.id,
      });
      toast.success('تم إنشاء الكوبون بنجاح');
      fetchCoupons();
      setFormData({
        code: '',
        description: '',
        type: 'percentage',
        value: '',
        min_order_amount: '',
        usage_limit: '',
        end_date: '',
        is_active: true,
      });
    } catch (error: any) {
      toast.error(error.message || 'فشل إنشاء الكوبون');
    } finally {
      setIsAdding(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الكوبون؟')) {
      try {
        await couponsApi.delete(id);
        toast.success('تم حذف الكوبون');
        fetchCoupons();
      } catch (error) {
        toast.error('فشل حذف الكوبون');
      }
    }
  };

  const handleToggleStatus = async (coupon: Coupon) => {
    try {
      await couponsApi.update(coupon.id, { is_active: !coupon.isActive });
      toast.success('تم تحديث حالة الكوبون');
      fetchCoupons();
    } catch (error) {
      toast.error('فشل تحديث الحالة');
    }
  };

  if (loading && coupons.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الكوبونات</h1>
          <p className="text-gray-500 dark:text-gray-400">إدارة أكواد الخصم والعروض الترويجية</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
              <Plus className="w-4 h-4" />
              إنشاء كوبون
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>إنشاء كوبون جديد</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>كود الكوبون</Label>
                <Input 
                  required
                  placeholder="مثال: SUMMER2024" 
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                />
              </div>
              <div className="space-y-2">
                <Label>الوصف</Label>
                <Input 
                  placeholder="مثال: خصم خاص بمناسبة الصيف" 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>نوع الخصم</Label>
                  <Select 
                    value={formData.type}
                    onValueChange={(v) => setFormData({...formData, type: v as any})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">نسبة مئوية (%)</SelectItem>
                      <SelectItem value="fixed">مبلغ ثابت (ريال)</SelectItem>
                      <SelectItem value="free_shipping">شحن مجاني</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>قيمة الخصم</Label>
                  <Input 
                    type="number" 
                    required={formData.type !== 'free_shipping'}
                    disabled={formData.type === 'free_shipping'}
                    placeholder={formData.type === 'free_shipping' ? '0' : '20'} 
                    value={formData.value}
                    onChange={(e) => setFormData({...formData, value: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الحد الأدنى للشراء</Label>
                  <Input 
                    type="number" 
                    placeholder="100" 
                    value={formData.min_order_amount}
                    onChange={(e) => setFormData({...formData, min_order_amount: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>تاريخ الانتهاء</Label>
                  <Input 
                    type="date" 
                    value={formData.end_date}
                    onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>إجمالي عدد الاستخدامات</Label>
                <Input 
                  type="number" 
                  placeholder="100" 
                  value={formData.usage_limit}
                  onChange={(e) => setFormData({...formData, usage_limit: e.target.value})}
                />
              </div>
              <DialogFooter>
                <Button 
                  type="submit" 
                  disabled={isAdding}
                  className="w-full bg-[#0d9488] hover:bg-[#0f766e]"
                >
                  {isAdding ? <Loader2 className="w-4 h-4 animate-spin ml-2" /> : "إنشاء الكوبون"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Grid of Coupons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon) => (
          <Card key={coupon.id} className={!coupon.isActive ? 'opacity-60' : ''}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <code className="bg-[#0d9488]/10 text-[#0d9488] px-3 py-1 rounded-lg font-mono font-bold text-lg">
                    {coupon.code}
                  </code>
                  <button onClick={() => {
                    navigator.clipboard.writeText(coupon.code);
                    toast.success('تم نسخ الكود');
                  }} className="p-1 hover:bg-gray-100 rounded">
                    <Copy className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm"><MoreHorizontal className="w-4 h-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleToggleStatus(coupon)}>
                      <Check className="w-4 h-4 ml-2" /> {coupon.isActive ? 'تعطيل' : 'تفعيل'}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(coupon.id)}>
                      <Trash2 className="w-4 h-4 ml-2" /> حذف
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <p className="text-sm text-gray-500 mb-4">{coupon.description}</p>
              
              <div className="flex gap-2 mb-4">
                {getTypeBadge(coupon.type)}
                <Badge variant={coupon.isActive ? 'default' : 'secondary'}>
                  {coupon.isActive ? 'نشط' : 'غير نشط'}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xl font-bold text-[#0d9488]">
                    {coupon.type === 'percentage' ? `${coupon.value}%` : `${coupon.value} ريال`}
                  </p>
                  <p className="text-xs text-gray-500">الخصم</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xl font-bold">{coupon.usageCount}</p>
                  <p className="text-xs text-gray-500">مرات الاستخدام</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t space-y-1 text-sm text-gray-600">
                {coupon.minPurchase && (
                  <div className="flex justify-between">
                    <span>الحد الأدنى:</span>
                    <span className="font-medium text-gray-900">{coupon.minPurchase} ريال</span>
                  </div>
                )}
                {coupon.endDate && (
                  <div className="flex justify-between">
                    <span>ينتهي في:</span>
                    <span className="flex items-center gap-1 font-medium text-gray-900">
                      <Calendar className="w-3 h-3" />
                      {new Date(coupon.endDate).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
