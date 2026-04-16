import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Package,
  Calendar,
  Truck,
  CheckCircle2,
  Clock,
  ChevronRight,
  ArrowRight,
  Loader2,
  ExternalLink,
  MapPin,
  CreditCard,
  User as UserIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { publicStoreApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export default function StoreOrdersPage() {
  const { slug } = useParams<{ slug: string }>();
  const { isCustomerAuthenticated } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmingOrderId, setConfirmingOrderId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (isCustomerAuthenticated) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [slug, isCustomerAuthenticated]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await publicStoreApi.getOrders(slug!);
      if (res.success) {
        setOrders(res.data);
      }
    } catch (error) {
      console.error('Error fetching orders', error);
      toast.error('فشل تحميل الطلبات');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmReceived = async (orderId: string) => {
    try {
      setConfirmingOrderId(orderId);
      const res = await publicStoreApi.confirmReceived(slug!, orderId);
      if (res.success) {
        toast.success(res.message || 'تم تأكيد استلام الطلب بنجاح');
        await fetchOrders();
      } else {
        toast.error(res.message || 'فشل تأكيد الاستلام');
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء تأكيد الاستلام');
    } finally {
      setConfirmingOrderId(null);
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return ['pending', 'processing'].includes(order.status);
    return order.status === activeTab;
  });

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[var(--theme-primary)]" />
      </div>
    );
  }

  if (!isCustomerAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-20 text-center" dir="rtl">
        <div className="w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
          <Clock className="w-8 h-8 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold mb-4">يرجى تسجيل الدخول</h2>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">يجب عليك تسجيل الدخول لتتمكن من عرض طلباتك السابقة وتتبع طلبك الحالي.</p>
        <Link to={`/store/${slug}/auth`}>
          <Button className="h-12 px-8 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] rounded-xl font-bold">تسجيل الدخول</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)]">الرئيسية</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <span className="text-gray-900 dark:text-white font-medium">طلباتي</span>
      </nav>

      <h1 className="text-3xl font-extrabold mb-10 flex items-center gap-3">
        <Package className="w-8 h-8 text-[var(--theme-primary)]" />
        طلباتي السابقة
      </h1>

      <div className="mb-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} dir="rtl">
          <TabsList className="bg-white dark:bg-gray-950 border dark:border-gray-800 p-1 rounded-xl w-full sm:w-auto h-auto grid grid-cols-2 sm:flex">
            <TabsTrigger value="all" className="rounded-lg py-2 px-6 data-[state=active]:bg-[var(--theme-primary)] data-[state=active]:text-white font-bold transition-all">الكل</TabsTrigger>
            <TabsTrigger value="pending" className="rounded-lg py-2 px-6 data-[state=active]:bg-[var(--theme-primary)] data-[state=active]:text-white font-bold transition-all">معلق</TabsTrigger>
            <TabsTrigger value="shipped" className="rounded-lg py-2 px-6 data-[state=active]:bg-[var(--theme-primary)] data-[state=active]:text-white font-bold transition-all">تم الشحن</TabsTrigger>
            <TabsTrigger value="delivered" className="rounded-lg py-2 px-6 data-[state=active]:bg-[var(--theme-primary)] data-[state=active]:text-white font-bold transition-all">تم التوصيل</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-[2rem] border-2 border-dashed border-gray-200 dark:border-gray-800">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-bold mb-6">لا توجد لديك أي طلبات في هذا القسم.</p>
          <Link to={`/store/${slug}/products`}>
            <Button variant="outline" className="h-11 rounded-xl">ابدأ التسوق الآن</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredOrders.map(order => (
            <Card key={order.id} className="border-none shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 rounded-[2rem] overflow-hidden bg-white dark:bg-gray-950">
              <CardHeader className="bg-gray-50/50 dark:bg-gray-900/50 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">رقم الطلب</p>
                    <h3 className="font-extrabold text-lg text-gray-900 dark:text-white">#{order.order_number}</h3>
                  </div>
                  <div className="text-sm">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">تاريخ الطلب</p>
                    <p className="font-bold flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[var(--theme-primary)]" />
                      {new Date(order.created_at).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">إجمالي المبلغ</p>
                    <p className="font-extrabold text-[var(--theme-primary)] text-lg">{order.total} SAR</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Badge className={`${getStatusColor(order.status)} border-none px-4 py-1.5 rounded-full text-xs font-bold shadow-sm`}>
                      {getStatusLabel(order.status)}
                    </Badge>
                    {['shipped', 'processing'].includes(order.status) && (
                      <Button 
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white gap-2 rounded-xl font-bold h-8 px-3 text-xs"
                        onClick={() => handleConfirmReceived(String(order.id))}
                        disabled={confirmingOrderId === String(order.id)}
                      >
                        {confirmingOrderId === String(order.id) ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        تأكيد تم الاستلام
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Order Items */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-[var(--theme-primary)]" />
                      المنتجات
                    </h4>
                    {order.items?.map((item: any) => (
                      <div key={item.id} className="flex gap-4 p-3 rounded-2xl bg-gray-50/30 dark:bg-gray-900/30 border border-gray-100 dark:border-gray-800 group hover:shadow-md transition-all">
                        <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm shrink-0 flex items-center justify-center">
                          {(() => {
                            let mainImage = item.product?.image;
                            if (!mainImage && item.product?.images) {
                              try {
                                const images = typeof item.product.images === 'string' ? JSON.parse(item.product.images) : item.product.images;
                                if (Array.isArray(images) && images.length > 0) mainImage = images[0];
                              } catch (e) { }
                            }
                            return mainImage ? (
                              <img src={mainImage} alt={item.product_name} className="w-full h-full object-stretch" />
                            ) : (
                              <ShoppingBag className="w-6 h-6 text-gray-200" />
                            );
                          })()}
                        </div>
                        <div className="flex-1 min-w-0 pt-1">
                          <p className="font-bold text-sm truncate group-hover:text-[var(--theme-primary)] transition-colors">{item.product_name}</p>
                          <p className="text-xs text-gray-500 mt-1 italic">{item.quantity} وحدة × {item.price} SAR</p>
                        </div>
                        <div className="pt-1 text-left">
                          <p className="font-bold text-sm text-[var(--theme-primary)]">{item.subtotal} SAR</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Info */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                        <Truck className="w-4 h-4 text-green-600" />
                        معلومات التوصيل
                      </h4>
                      <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-900/50 space-y-3 shadow-sm italic text-sm">
                        <div className="flex items-center gap-3">
                          <UserIcon className="w-4 h-4 text-gray-400" />
                          <span className="font-bold text-gray-700 dark:text-gray-300">
                            {order.shipping_address?.name || 'غير محدد'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {order.shipping_address?.city}, {order.shipping_address?.address}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-500">
                            طريقة الدفع: <span className="font-bold text-[var(--theme-primary)]">{order.payment_method === 'cod' ? 'الدفع عند الاستلام' : order.payment_method}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-6 sm:p-8 bg-gray-50/20 border-t dark:border-gray-800 flex justify-between items-center">
                <div />
                <Button variant="ghost" className="text-[var(--theme-primary)] gap-2 hover:bg-[var(--theme-primary)]/10 dark:hover:bg-blue-900/10">
                  طباعة الفاتورة
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Continue Shopping Link */}
      <div className="mt-12 text-center">
        <Link to={`/store/${slug}/products`} className="text-[var(--theme-primary)] font-bold hover:underline inline-flex items-center gap-2 group">
          متابعة التسوق
          <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30';
    case 'processing': return 'bg-[var(--theme-primary)]/20 text-[var(--theme-primary)] dark:bg-blue-900/30';
    case 'shipped': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30';
    case 'delivered': return 'bg-green-100 text-green-700 dark:bg-green-900/30';
    case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30';
    default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30';
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case 'pending': return 'قيد الانتظار';
    case 'processing': return 'قيد المعالجة';
    case 'shipped': return 'تم الشحن';
    case 'delivered': return 'تم التوصيل';
    case 'cancelled': return 'ملغي';
    default: return status;
  }
}
