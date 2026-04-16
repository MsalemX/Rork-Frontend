import { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Mail,
  Phone,
  ShoppingBag,
  DollarSign,
  Calendar,
  MapPin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
} from '@/components/ui/dialog';
import { customersApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { Loader2, ShoppingCart } from 'lucide-react';
import type { Customer } from '@/types';

export default function CustomersPage() {
  const { adminUser: user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [customerOrders, setCustomerOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [stats, setStats] = useState({
    totalCustomers: 0,
    newThisMonth: 0,
    activeNow: 0,
    avgSpend: 0,
  });

  useEffect(() => {
    fetchCustomers();
  }, [searchQuery]);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const storeId = user?.store?.id;
      const data = await customersApi.getAll({
        search: searchQuery || undefined,
        store_id: storeId
      });
      
      if (data.success && Array.isArray(data.data)) {
        const mappedCustomers = data.data.map((c: any) => ({
          id: String(c.id),
          name: c.name,
          email: c.email,
          phone: c.phone,
          avatar: c.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`,
          ordersCount: c.orders_count || 0,
          totalSpent: Number(c.total_spent || 0),
          createdAt: c.created_at,
          lastOrderAt: c.last_order_at,
          addresses: Array.isArray(c.addresses) ? c.addresses : [],
        }));
        
        setCustomers(mappedCustomers);
        
        // Mocking some stats derived from data for now
        setStats({
          totalCustomers: mappedCustomers.length,
          newThisMonth: mappedCustomers.filter((c: any) => {
            const date = new Date(c.createdAt);
            const now = new Date();
            return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
          }).length,
          activeNow: mappedCustomers.filter((c: any) => c.ordersCount > 0).length,
          avgSpend: mappedCustomers.length > 0 
            ? mappedCustomers.reduce((acc: number, curr: any) => acc + curr.totalSpent, 0) / mappedCustomers.length 
            : 0,
        });
      } else {
        setCustomers([]);
        setStats({ totalCustomers: 0, newThisMonth: 0, activeNow: 0, avgSpend: 0 });
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers;

  const handleViewCustomer = async (customer: Customer) => {
    setSelectedCustomer(customer);
    setCustomerOrders([]);
    try {
      setLoadingOrders(true);
      const storeId = user?.store?.id;
      const res = await customersApi.getOrders(customer.id, storeId);
      if (res.success && Array.isArray(res.data)) {
        setCustomerOrders(res.data);
      }
    } catch (err) {
      console.error('Error fetching customer orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">العملاء</h1>
          <p className="text-gray-500 dark:text-gray-400">
            إدارة عملاء متجرك
          </p>
        </div>
        <Button className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
          <Mail className="w-4 h-4" />
          إرسالة جماعية
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي العملاء', count: stats.totalCustomers, icon: ShoppingBag, color: 'bg-blue-500' },
          { label: 'عملاء جدد هذا الشهر', count: stats.newThisMonth, icon: Calendar, color: 'bg-green-500' },
          { label: 'عملاء نشطون', count: stats.activeNow, icon: Eye, color: 'bg-purple-500' },
          { label: 'متوسط الإنفاق', count: stats.avgSpend.toLocaleString(), icon: DollarSign, color: 'bg-orange-500' },
        ].map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.count}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="البحث في العملاء..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              تصفية
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="p-4 text-right font-medium">العميل</th>
                  <th className="p-4 text-right font-medium">معلومات التواصل</th>
                  <th className="p-4 text-right font-medium">الطلبات</th>
                  <th className="p-4 text-right font-medium">إجمالي الإنفاق</th>
                  <th className="p-4 text-right font-medium">آخر طلب</th>
                  <th className="p-4 text-right font-medium">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr 
                    key={customer.id} 
                    className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={customer.avatar} 
                          alt={customer.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {customer.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            عضو منذ {new Date(customer.createdAt).toLocaleDateString('ar-SA')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span>{customer.email}</span>
                        </div>
                        {customer.phone && (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span>{customer.phone}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary">{customer.ordersCount} طلب</Badge>
                    </td>
                    <td className="p-4 font-medium">
                      {customer.totalSpent.toLocaleString()} ريال
                    </td>
                    <td className="p-4 text-gray-500">
                      {customer.lastOrderAt 
                        ? new Date(customer.lastOrderAt).toLocaleDateString('ar-SA')
                        : '-'
                      }
                    </td>
                    <td className="p-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewCustomer(customer)}>
                            <Eye className="w-4 h-4 ml-2" />
                            عرض التفاصيل
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="w-4 h-4 ml-2" />
                            إرسال بريد
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleViewCustomer(customer)}>
                            <ShoppingCart className="w-4 h-4 ml-2" />
                            عرض الطلبات
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Customer Details Dialog */}
      <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل العميل</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-6">
              {/* Customer Info */}
              <div className="flex items-center gap-4">
                <img 
                  src={selectedCustomer.avatar} 
                  alt={selectedCustomer.name}
                  className="w-20 h-20 rounded-full"
                />
                <div>
                  <h3 className="text-xl font-bold">{selectedCustomer.name}</h3>
                  <p className="text-gray-500">{selectedCustomer.email}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <Badge variant="secondary" className="px-3 py-1">
                      <ShoppingBag className="w-4 h-4 ml-2" />
                      {selectedCustomer.ordersCount} طلبات
                    </Badge>
                    <Badge variant="secondary" className="px-3 py-1 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200">
                      <DollarSign className="w-4 h-4 ml-2" />
                      إجمالي الإنفاق: {selectedCustomer.totalSpent.toLocaleString()} ريال
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">رقم الهاتف</p>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{selectedCustomer.phone || 'غير متوفر'}</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">تاريخ الانضمام</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>{new Date(selectedCustomer.createdAt).toLocaleDateString('ar-SA')}</span>
                  </div>
                </div>
              </div>

              {/* Addresses */}
              <div>
                <p className="font-medium mb-3">العناوين</p>
                {selectedCustomer.addresses.length > 0 ? (
                  <div className="space-y-3">
                    {selectedCustomer.addresses.map((address) => (
                      <div 
                        key={address.id} 
                        className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{address.name}</span>
                              {address.isDefault && (
                                <Badge className="bg-[#0d9488]">افتراضي</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 mt-1">
                              {address.address1}
                              {address.address2 && `, ${address.address2}`}
                            </p>
                            <p className="text-sm text-gray-500">
                              {address.city}, {address.country}
                            </p>
                            <p className="text-sm text-gray-500">{address.phone}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">لا توجد عناوين مسجلة</p>
                )}
              </div>

              {/* Orders History */}
              <div>
                <p className="font-medium mb-3">سجل الطلبات</p>
                {loadingOrders ? (
                  <div className="flex justify-center py-4">
                    <Loader2 className="w-6 h-6 animate-spin text-[#0d9488]" />
                  </div>
                ) : customerOrders.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {customerOrders.map((order: any) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm">
                        <div>
                          <span className="font-medium">#{order.order_number}</span>
                          <span className="text-gray-500 mr-2">{order.items_count} عنصر</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{Number(order.total).toLocaleString()} ريال</span>
                          <Badge variant="secondary" className="text-xs">{order.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">لا توجد طلبات لهذا العميل</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
