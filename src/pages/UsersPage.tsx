import { useState, useEffect } from 'react';
import {
  Users,
  Shield,
  Store,
  MoreHorizontal,
  Edit,
  Trash2,
  Loader2,
  Check,
  UserCheck,
  UserX,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { adminApi } from '@/services/api';
import { toast } from 'sonner';

const getRoleBadge = (role: string) => {
  const map: Record<string, { label: string; cls: string }> = {
    admin: { label: 'أدمن', cls: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' },
    merchant: { label: 'تاجر', cls: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' },
    customer: { label: 'عميل', cls: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' },
  };
  const config = map[role] || { label: role, cls: 'bg-gray-100 text-gray-800' };
  return <Badge className={config.cls}>{config.label}</Badge>;
};

const getStatusBadge = (status: string) => {
  if (status === 'active') return <Badge className="bg-emerald-100 text-emerald-800">نشط</Badge>;
  if (status === 'suspended') return <Badge className="bg-red-100 text-red-800">موقوف</Badge>;
  return <Badge className="bg-gray-100 text-gray-700">غير نشط</Badge>;
};

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const [editingUser, setEditingUser] = useState<any>(null);
  const [editData, setEditData] = useState({ role: '', status: '' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await adminApi.users.getAll();
      if (res.success) setUsers(res.data || []);
    } catch {
      toast.error('فشل جلب قائمة المستخدمين');
    } finally {
      setLoading(false);
    }
  };

  const openEdit = (user: any) => {
    setEditingUser(user);
    setEditData({ role: user.role, status: user.status });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await adminApi.users.update(editingUser.id, editData);
      if (res.success) {
        toast.success('تم تحديث بيانات المستخدم');
        setEditingUser(null);
        fetchUsers();
      }
    } catch (err: any) {
      toast.error(err.message || 'فشل التحديث');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (user: any) => {
    if (!confirm(`هل أنت متأكد من حذف حساب "${user.name}" ومتاجره نهائياً؟`)) return;
    try {
      await adminApi.users.delete(user.id);
      toast.success('تم حذف المستخدم ومتاجره بنجاح');
      fetchUsers();
    } catch (err: any) {
      toast.error(err.message || 'فشل الحذف');
    }
  };

  const filtered = users.filter(u => {
    const matchSearch = u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const totalAdmins = users.filter(u => u.role === 'admin').length;
  const totalMerchants = users.filter(u => u.role === 'merchant').length;
  const totalCustomers = users.filter(u => u.role === 'customer').length;

  return (
    <div className="space-y-6 fade-in" dir="rtl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">إدارة المستخدمين</h1>
        <p className="text-gray-500 dark:text-gray-400">جميع الحسابات المسجلة في المنصة</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي الحسابات', value: users.length, icon: <Users className="w-5 h-5" />, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'مدراء النظام', value: totalAdmins, icon: <Shield className="w-5 h-5" />, color: 'bg-rose-50 text-rose-600' },
          { label: 'كبار التجار', value: totalMerchants, icon: <Store className="w-5 h-5" />, color: 'bg-blue-50 text-blue-600' },
          { label: 'العملاء المسجلين', value: totalCustomers, icon: <UserCheck className="w-5 h-5" />, color: 'bg-emerald-50 text-emerald-600' },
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

      <Dialog open={!!editingUser} onOpenChange={v => !v && setEditingUser(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>تعديل بيانات المستخدم</DialogTitle>
          </DialogHeader>
          {editingUser && (
            <form onSubmit={handleUpdate} className="space-y-4 pt-2">
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  {editingUser.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div>
                  <p className="font-semibold text-sm">{editingUser.name}</p>
                  <p className="text-xs text-gray-500" dir="ltr">{editingUser.email}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label>الصلاحية (Role)</Label>
                <Select value={editData.role} onValueChange={v => setEditData({ ...editData, role: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">أدمن</SelectItem>
                    <SelectItem value="merchant">تاجر</SelectItem>
                    <SelectItem value="customer">عميل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>الحالة (Status)</Label>
                <Select value={editData.status} onValueChange={v => setEditData({ ...editData, status: v })}>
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
                <Button type="submit" disabled={saving} className="w-full bg-[#0d9488] hover:bg-[#0f766e]">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin ml-2" /> : <Check className="w-4 h-4 ml-2" />}
                  حفظ التغييرات
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="bg-white dark:bg-gray-800 pb-2">
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-2">
                 <Users className="w-5 h-5 text-gray-400" />
                 <h3 className="font-bold text-gray-700 dark:text-gray-200">قائمة المستخدمين</h3>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                   <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                   <Input
                    placeholder="ابحث بالاسم أو الإيميل..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="pr-10 h-9 text-xs"
                  />
                </div>
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-full sm:w-40 h-9 text-xs">
                    <SelectValue placeholder="فلترة بالدور" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">كل الأدوار</SelectItem>
                    <SelectItem value="admin">مدير نظام</SelectItem>
                    <SelectItem value="merchant">تاجر</SelectItem>
                    <SelectItem value="customer">عميل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
           </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-10 h-10 animate-spin text-[#1e40af]" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">لا توجد نتائج</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50 dark:bg-gray-900 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4 text-right">المعلومات الشخصية</th>
                    <th className="px-6 py-4 text-right">المسمي الوظيفي</th>
                    <th className="px-6 py-4 text-right">النشاط</th>
                    <th className="px-6 py-4 text-right">الحالة</th>
                    <th className="px-6 py-4 text-right">تاريخ الانضمام</th>
                    <th className="px-6 py-4 text-left">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(user => (
                    <tr
                      key={user.id}
                      className="border-t border-gray-50 dark:border-gray-800 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm border-2 border-white dark:border-gray-900">
                            {user.name?.[0]?.toUpperCase() || 'U'}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white text-sm group-hover:text-indigo-600 transition-colors">{user.name}</p>
                            <p className="text-[11px] text-gray-400 lowercase" dir="ltr">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">{getRoleBadge(user.role)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-sm font-semibold">
                          <Store className="w-3.5 h-3.5 text-gray-300" />
                          <span>{user.stores_count ?? 0}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(user.status)}</td>
                      <td className="px-6 py-4 text-xs font-medium text-gray-500">
                        {user.created_at ? new Date(user.created_at).toLocaleDateString('ar-SA') : '-'}
                      </td>
                      <td className="px-6 py-4 text-left">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" className="w-48">
                            <DropdownMenuItem onClick={() => openEdit(user)}>
                              <Edit className="w-4 h-4 ml-2" />
                              تعديل الحساب
                            </DropdownMenuItem>
                            {user.status === 'active' ? (
                              <DropdownMenuItem className="text-amber-500" onClick={() => adminApi.users.update(user.id, { status: 'suspended' }).then(() => { toast.success('تم إيقاف الحساب'); fetchUsers(); })}>
                                <UserX className="w-4 h-4 ml-2" />
                                تجميد العضوية
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem className="text-emerald-500" onClick={() => adminApi.users.update(user.id, { status: 'active' }).then(() => { toast.success('تم تفعيل الحساب'); fetchUsers(); })}>
                                <UserCheck className="w-4 h-4 ml-2" />
                                إلغاء التجميد
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600 focus:text-red-700 focus:bg-red-50" onClick={() => handleDelete(user)}>
                              <Trash2 className="w-4 h-4 ml-2" />
                              حذف المستخدم نهائياً
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Roles Reference */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">الأدوار والصلاحيات في المنصة</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { role: 'أدمن', desc: 'تحكم كامل في المنصة وجميع البيانات والإعدادات', color: 'bg-red-500' },
              { role: 'تاجر', desc: 'إدارة متجره الخاص: المنتجات، الطلبات، الفئات، الكوبونات', color: 'bg-blue-500' },
              { role: 'عميل', desc: 'مستخدم عادي، يمكنه تصفح المتاجر والطلب', color: 'bg-green-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 border rounded-lg dark:border-gray-700">
                <div className={`w-3 h-3 ${item.color} rounded-full mt-1.5 shrink-0`} />
                <div>
                  <p className="font-medium text-sm">{item.role}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
