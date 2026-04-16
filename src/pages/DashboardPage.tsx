import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Users,
  Package,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { dashboardApi, productsApi, ordersApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';

interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
}

interface Order {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    avatar: string;
  };
  total: number;
  status: string;
  createdAt: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  images: string[];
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
    pending: 'معلق',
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

export default function DashboardPage() {
  const { adminUser: user } = useAuth();
  const [dateRange, setDateRange] = useState('7days');
  const [stats, setStats] = useState<DashboardStats>({
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [salesData, setSalesData] = useState<any[]>([]);
  const [orderStatusData, setOrderStatusData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [storeName, setStoreName] = useState('متجري');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const storeId = user?.store?.id;

      // Fetch dashboard stats
      const statsData = await dashboardApi.getStats(storeId);
      if (statsData.success && statsData.data) {
        setStats({
          totalSales: Number(statsData.data.total_sales || 0),
          totalOrders: Number(statsData.data.total_orders || 0),
          totalCustomers: Number(statsData.data.total_customers || 0),
          totalProducts: Number(statsData.data.total_products || 0),
        });

        // Format sales chart data - using 'sales' field from backend
        if (statsData.data.sales_chart) {
          setSalesData(statsData.data.sales_chart.map((item: any) => ({
            name: new Date(item.date).toLocaleDateString('ar-SA', { weekday: 'short' }),
            sales: Number(item.sales || item.revenue || 0),
          })));
        }

        // Format order status data
        if (statsData.data.orders_by_status) {
          const statusMap: Record<string, { label: string, color: string }> = {
            pending: { label: 'معلق', color: '#f59e0b' },
            processing: { label: 'قيد المعالجة', color: '#3b82f6' },
            shipped: { label: 'تم الشحن', color: '#8b5cf6' },
            delivered: { label: 'تم التوصيل', color: '#10b981' },
            cancelled: { label: 'ملغي', color: '#ef4444' },
            refunded: { label: 'مسترد', color: '#6b7280' },
          };

          const formattedStatuses = statsData.data.orders_by_status.map((item: any) => ({
            status: statusMap[item.status]?.label || item.status,
            count: Number(item.count),
            color: statusMap[item.status]?.color || '#94a3b8',
          }));

          setOrderStatusData(formattedStatuses);
        }

        // Best Selling Products from stats
        if (statsData.data.best_selling_products) {
          setProducts(statsData.data.best_selling_products.map((p: any) => {
            let productImages: string[] = [];
            
            // Robust parsing for images that might be double-stringified
            const parseImageData = (data: any): string[] => {
              if (!data) return [];
              if (Array.isArray(data)) return data.filter(Boolean);
              if (typeof data !== 'string') return [];
              
              try {
                let firstPass = JSON.parse(data);
                if (Array.isArray(firstPass)) return firstPass.filter(Boolean);
                if (typeof firstPass === 'string') {
                  let secondPass = JSON.parse(firstPass);
                  if (Array.isArray(secondPass)) return secondPass.filter(Boolean);
                  if (typeof secondPass === 'string') return [secondPass];
                }
                return [];
              } catch (e) {
                // Not JSON, maybe a raw URL
                if (data.startsWith('http')) return [data];
                return [];
              }
            };

            if (p.featured_image) {
              productImages = [p.featured_image];
            } else {
              productImages = parseImageData(p.images);
            }

            return {
              id: String(p.product_id),
              name: p.product_name || p.name,
              price: Number(p.total_revenue || 0),
              quantity: Number(p.total_quantity || 0),
              category: 'أفضل المبيعات',
              images: productImages.length > 0 ? productImages : [],
            };
          }));
        }
      }

      // Fetch recent orders (keep this for the recent orders table)
      const ordersData = await ordersApi.getAll({ limit: 5, store_id: storeId });
      if (ordersData.success && Array.isArray(ordersData.data)) {
        setOrders(ordersData.data.map((o: any) => ({
          id: o.id,
          orderNumber: o.order_number,
          customer: {
            name: o.customer?.name || 'عميل مجهول',
            avatar: o.customer?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${o.customer?.name || 'anon'}`,
          },
          total: o.total || 0,
          status: o.status,
          createdAt: o.created_at,
        })));
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'إجمالي المبيعات',
      value: stats.totalSales,
      change: 12.5,
      icon: DollarSign,
      color: 'bg-emerald-500',
      format: (v: number) => `${v.toLocaleString()} ريال`,
    },
    {
      title: 'الطلبات',
      value: stats.totalOrders,
      change: 8.2,
      icon: ShoppingCart,
      color: 'bg-blue-500',
      format: (v: number) => v.toLocaleString(),
    },
    {
      title: 'العملاء',
      value: stats.totalCustomers,
      change: 15.3,
      icon: Users,
      color: 'bg-purple-500',
      format: (v: number) => v.toLocaleString(),
    },
    {
      title: 'المنتجات',
      value: stats.totalProducts,
      change: 5.1,
      icon: Package,
      color: 'bg-orange-500',
      format: (v: number) => v.toLocaleString(),
    },
  ];

  const totalOrdersCount = orderStatusData.reduce((acc, curr) => acc + curr.count, 0);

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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            مرحباً، {user?.name || 'التاجر'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {user?.store?.name ? `متجر: ${user.store.name}` : 'إليك نظرة عامة على أداء متجرك'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            آخر 7 أيام
          </Button>
          <Link to="/reports">
            <Button className="bg-[#0d9488] hover:bg-[#0f766e]">
              عرض التقارير
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((card, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    {card.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {card.format(card.value)}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    {card.change >= 0 ? (
                      <>
                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-green-500">+{card.change}%</span>
                      </>
                    ) : (
                      <>
                        <ArrowDownRight className="w-4 h-4 text-red-500" />
                        <span className="text-sm text-red-500">{card.change}%</span>
                      </>
                    )}
                    <span className="text-sm text-gray-400">من الشهر الماضي</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>مخطط المبيعات</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>آخر 7 أيام</DropdownMenuItem>
                <DropdownMenuItem>آخر 30 يوم</DropdownMenuItem>
                <DropdownMenuItem>هذا الشهر</DropdownMenuItem>
                <DropdownMenuItem>هذا العام</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip
                    formatter={(value: number) => [`${value.toLocaleString()} ريال`, 'المبيعات']}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#0d9488"
                    fillOpacity={1}
                    fill="url(#colorSales)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Order Status */}
        <Card>
          <CardHeader>
            <CardTitle>حالة الطلبات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orderStatusData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-700 dark:text-gray-300">{item.status}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${totalOrdersCount > 0 ? (item.count / totalOrdersCount) * 100 : 0}%`,
                          backgroundColor: item.color
                        }}
                      />
                    </div>
                    <span className="font-medium w-8 text-left">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalOrdersCount}</p>
                <p className="text-gray-500">إجمالي الطلبات</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>أحدث الطلبات</CardTitle>
            <Link to="/orders">
              <Button variant="ghost" size="sm" className="text-[#0d9488]">
                عرض الكل
                <ArrowUpRight className="w-4 h-4 mr-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <th className="text-right py-3 text-sm font-medium text-gray-500">الطلب</th>
                    <th className="text-right py-3 text-sm font-medium text-gray-500">العميل</th>
                    <th className="text-right py-3 text-sm font-medium text-gray-500">المبلغ</th>
                    <th className="text-right py-3 text-sm font-medium text-gray-500">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="border-b border-gray-50 dark:border-gray-800/50">
                      <td className="py-3">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {order.orderNumber}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                          </p>
                        </div>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={order.customer.avatar}
                            alt=""
                            className="w-8 h-8 rounded-full"
                          />
                          <span className="text-gray-700 dark:text-gray-300">
                            {order.customer.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="font-medium">{order.total} ريال</span>
                      </td>
                      <td className="py-3">
                        {getStatusBadge(order.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>أفضل المنتجات مبيعاً</CardTitle>
            <Link to="/products">
              <Button variant="ghost" size="sm" className="text-[#0d9488]">
                عرض الكل
                <ArrowUpRight className="w-4 h-4 mr-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {products.slice(0, 5).map((product, index) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
                >
                  <span className="w-6 h-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white line-clamp-1">
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-500">{product.category}</p>
                  </div>
                  <div className="text-left">
                    <p className="font-medium">{product.price.toLocaleString()} ريال</p>
                    <p className="text-xs text-gray-500">
                      {product.quantity} مبيعة
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>إجراءات سريعة</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'إضافة منتج', href: '/products', icon: Package, color: 'bg-blue-500' },
              { label: 'طلب جديد', href: '/orders', icon: ShoppingCart, color: 'bg-green-500' },
              { label: 'إنشاء كوبون', href: '/coupons', icon: TrendingDown, color: 'bg-purple-500' },
              { label: 'تخصيص المتجر', href: '/themes', icon: Edit, color: 'bg-orange-500' },
            ].map((action, index) => (
              <Link key={index} to={action.href}>
                <div className="flex flex-col items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-[#0d9488] hover:shadow-md transition-all">
                  <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {action.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
