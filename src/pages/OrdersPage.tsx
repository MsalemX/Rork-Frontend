import { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Truck,
  CheckCircle,
  XCircle,
  Package,
  Calendar,
  Download,
  ShoppingBag,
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
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ordersApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';

interface Order {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    avatar: string;
  };
  total: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  fees: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    total: number;
    image: string;
  }>;
}

const getStatusBadge = (status: string) => {
  const styles: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
  };
  const labels: Record<string, string> = {
    pending: 'معلق',
    processing: 'قيد المعالجة',
    shipped: 'تم الشحن',
    delivered: 'تم التوصيل',
    cancelled: 'ملغي',
    refunded: 'مسترد',
  };
  return (
    <Badge className={styles[status] || 'bg-gray-100'}>
      {labels[status] || status}
    </Badge>
  );
};

const getPaymentStatusBadge = (status: string) => {
  const styles: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
  };
  const labels: Record<string, string> = {
    pending: 'بانتظار الدفع',
    paid: 'مدفوع',
    failed: 'فاشل',
    refunded: 'مسترد',
  };
  return (
    <Badge className={styles[status] || 'bg-gray-100'}>
      {labels[status] || status}
    </Badge>
  );
};

export default function OrdersPage() {
  const { adminUser: user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    pending: 0,
    shipped: 0,
    delivered: 0,
  });
  const [activeTab, setActiveTab] = useState('all');
  const [activePaymentTab, setActivePaymentTab] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, [searchQuery]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const storeId = user?.store?.id;
      const data = await ordersApi.getAll({
        limit: 50,
        search: searchQuery || undefined,
        store_id: storeId
      });

      if (data.success && Array.isArray(data.data)) {
        // Helper: safely parse images field (may be string, array, null, undefined)
        const parseImages = (raw: any): string[] => {
          if (!raw) return [];
          if (Array.isArray(raw)) return raw.filter(Boolean);
          if (typeof raw === 'string') {
            try { return JSON.parse(raw) || []; } catch { return []; }
          }
          return [];
        };

        const mappedOrders = data.data.map((o: any) => ({
          id: String(o.id),
          orderNumber: o.order_number,
          customer: {
            name: o.customer?.name || 'عميل مجهول',
            avatar: o.customer?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${o.customer?.name || 'anon'}`,
          },
          total: o.total || 0,
          subtotal: o.subtotal || 0,
          discount: o.discount_amount || 0,
          shipping: o.shipping_amount || 0,
          tax: o.tax_amount || 0,
          fees: o.fees_amount || 0,
          status: o.status,
          paymentStatus: o.payment_status,
          createdAt: o.created_at,
          items: o.items?.map((item: any) => {
            const imgs = parseImages(item.product?.images);
            return {
              id: String(item.id),
              name: item.product?.name || item.product_name || 'منتج',
              quantity: item.quantity,
              price: item.unit_price ?? item.price ?? 0,
              total: item.total ?? item.subtotal ?? 0,
              image: imgs[0] || item.product?.image || '',
            };
          }) || [],
        }));

        setOrders(mappedOrders);

        // Calculate stats
        const newStats = {
          pending: mappedOrders.filter((o: Order) => o.status === 'pending').length,
          shipped: mappedOrders.filter((o: Order) => o.status === 'shipped').length,
          delivered: mappedOrders.filter((o: Order) => o.status === 'delivered').length,
        };
        setStats(newStats);
      } else {
        setOrders([]);
        setStats({ pending: 0, shipped: 0, delivered: 0 });
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId: string, status: string) => {
    try {
      await ordersApi.updateStatus(orderId, status);
      await fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('فشل تحديث حالة الطلب');
    }
  };

  const handleMarkPaymentReceived = async (orderId: string) => {
    try {
      await ordersApi.updatePaymentStatus(orderId, 'paid');
      await fetchOrders();
    } catch (error) {
      console.error('Error marking payment received:', error);
      alert('فشل تحديث حالة الدفع');
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = activeTab === 'all' || order.status === activeTab;
    const matchesPayment = activePaymentTab === 'all' || order.paymentStatus === activePaymentTab;
    return matchesStatus && matchesPayment;
  });


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0d9488]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الطلبات</h1>
          <p className="text-gray-500 dark:text-gray-400">
            إدارة طلبات متجرك
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          تصدير
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'معلق', count: stats.pending, color: 'bg-yellow-500' },
          { label: 'تم الشحن', count: stats.shipped, color: 'bg-purple-500' },
          { label: 'تم التوصيل', count: stats.delivered, color: 'bg-green-500' },
        ].map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.count}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters and Tabs */}
      <div className="space-y-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} dir="rtl">
          <TabsList className="bg-white dark:bg-gray-950 border dark:border-gray-800 p-1 rounded-xl w-full sm:w-auto h-auto grid grid-cols-2 sm:flex">
            <TabsTrigger value="all" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">حالة الطلب: الكل</TabsTrigger>
            <TabsTrigger value="pending" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">معلق</TabsTrigger>
            <TabsTrigger value="shipped" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">تم الشحن</TabsTrigger>
            <TabsTrigger value="delivered" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">تم التوصيل</TabsTrigger>
            <TabsTrigger value="cancelled" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">ملغي</TabsTrigger>
          </TabsList>
        </Tabs>

        <Tabs value={activePaymentTab} onValueChange={setActivePaymentTab} dir="rtl">
          <TabsList className="bg-white dark:bg-gray-950 border dark:border-gray-800 p-1 rounded-xl w-full sm:w-auto h-auto grid grid-cols-2 sm:flex">
            <TabsTrigger value="all" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">حالة الدفع: الكل</TabsTrigger>
            <TabsTrigger value="pending" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">بانتظار الدفع</TabsTrigger>
            <TabsTrigger value="paid" className="rounded-lg py-2 px-6 data-[state=active]:bg-[#0d9488] data-[state=active]:text-white font-bold transition-all text-xs sm:text-sm">مدفوع</TabsTrigger>
          </TabsList>
        </Tabs>

        <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="البحث في الطلبات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              تصفية
            </Button>
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              التاريخ
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="p-4 text-right font-medium">رقم الطلب</th>
                  <th className="p-4 text-right font-medium">العميل</th>
                  <th className="p-4 text-right font-medium">التاريخ</th>
                  <th className="p-4 text-right font-medium">المبلغ</th>
                  <th className="p-4 text-right font-medium">الحالة</th>
                  <th className="p-4 text-right font-medium">الدفع</th>
                  <th className="p-4 text-right font-medium">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="p-4 font-medium">{order.orderNumber}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={order.customer.avatar}
                          alt=""
                          className="w-8 h-8 rounded-full"
                        />
                        <span>{order.customer.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="p-4 font-medium">{order.total} ريال</td>
                    <td className="p-4">{getStatusBadge(order.status)}</td>
                    <td className="p-4">{getPaymentStatusBadge(order.paymentStatus)}</td>
                    <td className="p-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                            <Eye className="w-4 h-4 ml-2" />
                            عرض التفاصيل
                          </DropdownMenuItem>
                          {/* Show Mark Shipped if pending/processing */}
                          {!['shipped', 'delivered', 'cancelled'].includes(order.status) && (
                            <DropdownMenuItem onSelect={() => handleUpdateStatus(order.id, 'shipped')}>
                              <Truck className="w-4 h-4 ml-2" />
                              تأكيد الشحن
                            </DropdownMenuItem>
                          )}
                          {/* Mark Payment Received for pending payment */}
                          {order.paymentStatus === 'pending' && (
                            <DropdownMenuItem onSelect={() => handleMarkPaymentReceived(order.id)}>
                              <CheckCircle className="w-4 h-4 ml-2 text-green-600" />
                              تأكيد استلام الدفع
                            </DropdownMenuItem>
                          )}
                          {!['delivered', 'cancelled'].includes(order.status) && (
                            <DropdownMenuItem onSelect={() => handleUpdateStatus(order.id, 'delivered')}>
                              <CheckCircle className="w-4 h-4 ml-2 text-green-600" />
                              تأكيد الاستلام (تم التوصيل)
                            </DropdownMenuItem>
                          )}
                          {!['cancelled','delivered'].includes(order.status) && (
                            <DropdownMenuItem
                              className="text-red-600"
                              onSelect={() => handleUpdateStatus(order.id, 'cancelled')}
                            >
                              <XCircle className="w-4 h-4 ml-2" />
                              إلغاء الطلب
                            </DropdownMenuItem>
                          )}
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
    </div>

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>

        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب {selectedOrder?.orderNumber}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              {/* Order Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">العميل</p>
                  <div className="flex items-center gap-2 mt-1">
                    <img
                      src={selectedOrder.customer.avatar}
                      alt=""
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="font-medium">{selectedOrder.customer.name}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">تاريخ الطلب</p>
                  <p className="font-medium">
                    {new Date(selectedOrder.createdAt).toLocaleDateString('ar-SA')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">حالة الطلب</p>
                  {getStatusBadge(selectedOrder.status)}
                </div>
                <div>
                  <p className="text-sm text-gray-500">حالة الدفع</p>
                  {getPaymentStatusBadge(selectedOrder.paymentStatus)}
                </div>
              </div>

              {/* Order Items */}
              <div>
                <p className="font-medium mb-3">المنتجات</p>
                <div className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 overflow-hidden shrink-0 flex items-center justify-center">
                        {(() => {
                          let mainImage = item.image;
                          // If no direct image, try to get from product if available
                          // (Assuming the API might nest it or handle it)
                          // For now, if item.image is empty, we show fallback
                          return mainImage ? (
                            <img src={mainImage} alt={item.name} className="w-full h-full object-stretch" />
                          ) : (
                            <ShoppingBag className="w-6 h-6 text-gray-200" />
                          );
                        })()}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {item.quantity} × {item.price} ريال
                        </p>
                      </div>
                      <p className="font-medium">{item.total} ريال</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">المجموع الفرعي</span>
                    <span>{selectedOrder.subtotal} ريال</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">الخصم</span>
                    <span>{selectedOrder.discount} ريال</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">الشحن</span>
                    <span>{selectedOrder.shipping} ريال</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">الضريبة</span>
                    <span>{selectedOrder.tax} ريال</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">رسوم إضافية</span>
                    <span>{selectedOrder.fees} ريال</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>الإجمالي</span>
                    <span>{selectedOrder.total} ريال</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2 pt-2 border-t">
                {!['shipped','delivered','cancelled'].includes(selectedOrder.status) && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-1"
                    onClick={() => { handleUpdateStatus(selectedOrder.id, 'shipped'); setSelectedOrder(null); }}
                  >
                    <Truck className="w-4 h-4" />
                    تأكيد الشحن
                  </Button>
                )}
                {!['delivered','cancelled'].includes(selectedOrder.status) && (
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white gap-1"
                    onClick={() => { handleUpdateStatus(selectedOrder.id, 'delivered'); setSelectedOrder(null); }}
                  >
                    <CheckCircle className="w-4 h-4" />
                    تأكيد التوصيل (تم الاستلام)
                  </Button>
                )}
                {selectedOrder.paymentStatus === 'pending' && (
                  <Button
                    size="sm"
                    className="bg-[#0d9488] hover:bg-[#0f766e] gap-1"
                    onClick={() => { handleMarkPaymentReceived(selectedOrder.id); setSelectedOrder(null); }}
                  >
                    <CheckCircle className="w-4 h-4" />
                    تأكيد استلام الدفع
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
