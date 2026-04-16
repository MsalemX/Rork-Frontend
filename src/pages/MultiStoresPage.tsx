import { useState, useEffect } from 'react';
import {
  Plus,
  Store,
  ShoppingBag,
  Users,
  MoreHorizontal,
  Edit,
  ExternalLink,
  Pause,
  Play,
  Trash2,
  Loader2,
  Check,
  UserPlus,
  UserCheck,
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { adminApi } from '@/services/api';
import { toast } from 'sonner';

const getStatusBadge = (status: string) => {
  const styles: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    suspended: 'bg-red-100 text-red-800',
  };
  const labels: Record<string, string> = {
    active: 'نشط',
    inactive: 'غير نشط',
    suspended: 'موقوف',
  };
  return (
    <Badge className={styles[status] || 'bg-gray-100'}>
      {labels[status] || status}
    </Badge>
  );
};

export default function MultiStoresPage() {
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [availableUsers, setAvailableUsers] = useState<any[]>([]);
  const [ownerMode, setOwnerMode] = useState<'new' | 'existing'>('new');
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingStore, setEditingStore] = useState<any>(null);

  const [formData, setFormData] = useState({
    owner_name: '',
    owner_email: '',
    owner_phone: '',
    owner_password: '',
    store_name: '',
    store_slug: '',
    description: '',
  });

  const [editData, setEditData] = useState({
    name: '',
    description: '',
    status: 'active',
  });

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const res = await adminApi.stores.getAll();
      if (res.success) setStores(res.data || []);
    } catch {
      toast.error('فشل جلب قائمة المتاجر');
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableUsers = async () => {
    try {
      const res = await adminApi.users.getAvailableForStore();
      if (res.success) setAvailableUsers(res.data || []);
    } catch {
      // silently fail
    }
  };

  const resetForm = () => {
    setFormData({
      owner_name: '',
      owner_email: '',
      owner_phone: '',
      owner_password: '',
      store_name: '',
      store_slug: '',
      description: '',
    });
    setOwnerMode('new');
    setSelectedUserId('');
  };

  const handleCreateStore = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);
    try {
      const payload: any = {
        store_name: formData.store_name,
        store_slug: formData.store_slug,
        description: formData.description,
      };
      if (ownerMode === 'existing') {
        payload.user_id = selectedUserId;
      } else {
        payload.owner_name = formData.owner_name;
        payload.owner_email = formData.owner_email;
        payload.owner_phone = formData.owner_phone;
        payload.owner_password = formData.owner_password;
      }
      const res = await adminApi.stores.create(payload);
      if (res.success) {
        toast.success('تم إنشاء المتجر بنجاح');
        setIsAddDialogOpen(false);
        resetForm();
        fetchStores();
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل في إنشاء المتجر');
    } finally {
      setIsAdding(false);
    }
  };

  const openEditModal = (store: any) => {
    setEditingStore(store);
    setEditData({
      name: store.name || '',
      description: store.description || '',
      status: store.status || 'active',
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateStore = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);
    try {
      const res = await adminApi.stores.update(editingStore.id, editData);
      if (res.success) {
        toast.success('تم تحديث بيانات المتجر');
        setIsEditDialogOpen(false);
        setEditingStore(null);
        fetchStores();
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل في تحديث المتجر');
    } finally {
      setIsAdding(false);
    }
  };

  const handleStatusToggle = async (store: any) => {
    const newStatus = store.status === 'active' ? 'inactive' : 'active';
    try {
      await adminApi.stores.update(store.id, { status: newStatus });
      toast.success(`تم ${newStatus === 'active' ? 'تفعيل' : 'إيقاف'} المتجر`);
      fetchStores();
    } catch {
      toast.error('فشل تحديث حالة المتجر');
    }
  };

  const handleDeleteStore = async (id: number) => {
    if (!confirm('هل أنت متأكد من حذف هذا المتجر؟')) return;
    try {
      await adminApi.stores.delete(id);
      toast.success('تم حذف المتجر بنجاح');
      fetchStores();
    } catch {
      toast.error('فشل حذف المتجر');
    }
  };

  const totalOrders = stores.reduce((s, st) => s + (st.orders_count || 0), 0);
  const totalProducts = stores.reduce((s, st) => s + (st.products_count || 0), 0);

  if (loading && stores.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <Loader2 className="w-12 h-12 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  return (
    <div className="space-y-6 fade-in" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">المتاجر</h1>
          <p className="text-gray-500 dark:text-gray-400">إدارة كافة متاجر المنصة من مكان واحد</p>
        </div>

        {/* Create Store Dialog */}
        <Dialog
          open={isAddDialogOpen}
          onOpenChange={(val) => {
            setIsAddDialogOpen(val);
            if (val) fetchAvailableUsers();
            if (!val) resetForm();
          }}
        >
          <DialogTrigger asChild>
            <Button className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
              <Plus className="w-4 h-4" />
              إضافة متجر جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>تأسيس متجر جديد</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateStore} className="space-y-6 pt-4">
              {/* Store Info */}
              <div className="space-y-4">
                <h3 className="font-semibold text-[#0d9488] border-b pb-2">تفاصيل المتجر</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>اسم المتجر</Label>
                    <Input
                      required
                      value={formData.store_name}
                      onChange={e => setFormData({ ...formData, store_name: e.target.value })}
                      placeholder="متجر الأحلام..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الرابط المخصص (اختياري)</Label>
                    <Input
                      value={formData.store_slug}
                      onChange={e => setFormData({ ...formData, store_slug: e.target.value })}
                      placeholder="my-store-123"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>وصف المتجر (اختياري)</Label>
                  <Textarea
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    placeholder="وصف بسيط لنشاط المتجر"
                  />
                </div>
              </div>

              {/* Owner section with toggle */}
              <div className="space-y-4">
                <h3 className="font-semibold text-[#0d9488] border-b pb-2">مالك المتجر</h3>

                {/* Mode toggle */}
                <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setOwnerMode('new')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                      ownerMode === 'new'
                        ? 'bg-white dark:bg-gray-700 shadow text-[#0d9488]'
                        : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    تسجيل مستخدم جديد
                  </button>
                  <button
                    type="button"
                    onClick={() => setOwnerMode('existing')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                      ownerMode === 'existing'
                        ? 'bg-white dark:bg-gray-700 shadow text-[#0d9488]'
                        : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    اختيار مستخدم موجود
                  </button>
                </div>

                {ownerMode === 'existing' ? (
                  <div className="space-y-2">
                    <Label>اختر مستخدماً من القائمة</Label>
                    {availableUsers.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-6 border rounded-lg dark:border-gray-700">
                        لا يوجد مستخدمون بدون متجر حالياً
                      </p>
                    ) : (
                      <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                        <SelectTrigger>
                          <SelectValue placeholder="-- اختر مستخدماً --" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableUsers.map(u => (
                            <SelectItem key={u.id} value={String(u.id)}>
                              {u.name} — {u.email}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>الاسم الكامل</Label>
                      <Input
                        required
                        value={formData.owner_name}
                        onChange={e => setFormData({ ...formData, owner_name: e.target.value })}
                        placeholder="الاسم"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>البريد الإلكتروني</Label>
                      <Input
                        required
                        type="email"
                        value={formData.owner_email}
                        onChange={e => setFormData({ ...formData, owner_email: e.target.value })}
                        placeholder="email@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>رقم الجوال (اختياري)</Label>
                      <Input
                        value={formData.owner_phone}
                        onChange={e => setFormData({ ...formData, owner_phone: e.target.value })}
                        placeholder="05xxxx"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>كلمة المرور</Label>
                      <Input
                        required
                        type="password"
                        value={formData.owner_password}
                        onChange={e => setFormData({ ...formData, owner_password: e.target.value })}
                        placeholder="******"
                      />
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button
                  type="submit"
                  disabled={isAdding}
                  className="w-full bg-[#0d9488] hover:bg-[#0f766e]"
                >
                  {isAdding ? <Loader2 className="w-4 h-4 animate-spin ml-2" /> : <Plus className="w-4 h-4 ml-2" />}
                  إنشاء المتجر
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي المتاجر', value: stores.length, icon: <Store className="w-5 h-5" />, color: 'bg-teal-50 text-teal-600' },
          { label: 'المتاجر النشطة', value: stores.filter(s => s.status === 'active').length, icon: <Check className="w-5 h-5" />, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'إجمالي الطلبات', value: totalOrders, icon: <ShoppingBag className="w-5 h-5" />, color: 'bg-purple-50 text-purple-600' },
          { label: 'عدد المنتجات', value: totalProducts, icon: <Users className="w-5 h-5" />, color: 'bg-orange-50 text-orange-600' },
        ].map((s, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-10 h-10 ${s.color} rounded-lg flex items-center justify-center`}>
                {s.icon}
              </div>
              <div>
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تعديل بيانات المتجر</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleUpdateStore} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>اسم المتجر</Label>
              <Input
                required
                value={editData.name}
                onChange={e => setEditData({ ...editData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>الوصف</Label>
              <Textarea
                value={editData.description}
                onChange={e => setEditData({ ...editData, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>حالة المتجر</Label>
              <Select
                value={editData.status}
                onValueChange={v => setEditData({ ...editData, status: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">نشط</SelectItem>
                  <SelectItem value="inactive">غير نشط</SelectItem>
                  <SelectItem value="suspended">موقوف</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isAdding} className="bg-[#0d9488] hover:bg-[#0f766e]">
                {isAdding ? <Loader2 className="w-4 h-4 animate-spin ml-2" /> : <Check className="w-4 h-4 ml-2" />}
                حفظ التعديلات
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Empty state */}
      {stores.length === 0 && !loading && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
          <Store className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">لا توجد متاجر بعد</h3>
          <p className="text-gray-500">قم بإضافة أول متجر للمنصة.</p>
        </div>
      )}

      {/* Stores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stores.map(store => (
          <Card key={store.id} className="hover:shadow-lg transition-all duration-300 border-none shadow-sm group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden shrink-0 border border-gray-50 dark:border-gray-700 group-hover:border-[#0d9488]/30 transition-colors">
                    {store.logo ? (
                      <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                    ) : (
                      <Store className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-[#0d9488] transition-colors">{store.name}</h3>
                    <p className="text-sm text-gray-500 line-clamp-1">{store.description || 'لا يوجد وصف متاح لهذا المتجر'}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {getStatusBadge(store.status)}
                      <span className="text-[11px] text-gray-400 bg-gray-50 dark:bg-gray-900 px-1.5 py-0.5 rounded" dir="ltr">/{store.slug}</span>
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => openEditModal(store)}>
                      <Edit className="w-4 h-4 ml-2" />
                      تعديل البيانات
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ExternalLink className="w-4 h-4 ml-2" />
                      معاينة المتجر
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleStatusToggle(store)}>
                      {store.status === 'active' ? (
                        <>
                          <Pause className="w-4 h-4 ml-2" />
                          إيقاف مؤقت
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 ml-2" />
                          تفعيل الخدمة
                        </>
                      )}
                    </DropdownMenuItem>
                    <div className="h-px bg-gray-100 dark:bg-gray-800 my-1" />
                    <DropdownMenuItem
                      className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/10"
                      onClick={() => handleDeleteStore(store.id)}
                    >
                      <Trash2 className="w-4 h-4 ml-2" />
                      حذف نهائي
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-50 dark:border-gray-800">
                <div className="text-center group-hover:bg-gray-50 dark:group-hover:bg-gray-900/50 rounded-lg p-2 transition-colors">
                  <p className="text-2xl font-black text-gray-900 dark:text-white">{store.products_count || 0}</p>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">منتج معروض</p>
                </div>
                <div className="text-center group-hover:bg-gray-50 dark:group-hover:bg-gray-900/50 rounded-lg p-2 transition-colors border-r border-gray-50 dark:border-gray-800">
                  <p className="text-2xl font-black text-gray-900 dark:text-white">{store.orders_count || 0}</p>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">طلب مكتمل</p>
                </div>
              </div>

              {store.user && (
                <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-800">
                  <div className="flex items-center gap-2 mb-2">
                     <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                        {store.user.name[0]}
                     </div>
                     <span className="text-[11px] font-bold text-gray-400 uppercase">المالك المسؤول</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{store.user.name}</span>
                    <span className="text-gray-400" dir="ltr">{store.user.email}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
