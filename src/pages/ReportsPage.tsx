import { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  Filter,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { dashboardApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444'];

export default function ReportsPage() {
  const { adminUser: user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
  });
  const [salesData, setSalesData] = useState<any[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [bestSellingProducts, setBestSellingProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await dashboardApi.getStats(user?.store?.id);
      if (res.success && res.data) {
        setStats({
          totalSales: Number(res.data.total_sales || 0),
          totalOrders: Number(res.data.total_orders || 0),
          totalCustomers: Number(res.data.total_customers || 0),
          totalProducts: Number(res.data.total_products || 0),
        });

        // Format sales chart data
        if (res.data.sales_chart) {
          setSalesData(res.data.sales_chart.map((item: any) => ({
            name: new Date(item.date).toLocaleDateString('ar-SA', { weekday: 'long' }),
            sales: Number(item.revenue || item.sales || 0),
          })));
        }

        // Connect Category Data
        if (res.data.sales_by_category) {
          setCategoryData(res.data.sales_by_category.map((item: any) => ({
            name: item.name,
            value: Number(item.value || 0),
          })));
        }

        // Connect Best Selling Products
        if (res.data.best_selling_products) {
          setBestSellingProducts(res.data.best_selling_products.map((item: any) => {
            let itemImages: string[] = [];
            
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

            if (item.featured_image) {
              itemImages = [item.featured_image];
            } else {
              itemImages = parseImageData(item.images);
            }

            return {
              name: item.product_name || item.name,
              sales: Number(item.total_quantity || item.sales || 0),
              revenue: Number(item.total_revenue || item.revenue || 0),
              image: itemImages.length > 0 ? itemImages[0] : null,
            };
          }));
        }
      }
    } catch (err: any) {
      toast.error('حدث خطأ أثناء جلب التقارير');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#0d9488] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">التقارير</h1>
          <p className="text-gray-500 dark:text-gray-400">
            تحليلات وإحصائيات متجرك
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            آخر 7 أيام
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => window.print()}>
            <Download className="w-4 h-4" />
            تصدير
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-[#0d9488]" />
              <span className="text-sm text-gray-500">المبيعات</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalSales.toLocaleString()} ريال</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingCart className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-500">الطلبات</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalOrders.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-purple-500" />
              <span className="text-sm text-gray-500">العملاء</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalCustomers.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-gray-500">المنتجات</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalProducts.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="sales">
        <TabsList className="grid w-full grid-cols-2 lg:w-auto">
          <TabsTrigger value="sales">المبيعات</TabsTrigger>
          <TabsTrigger value="products">تحليلات أخرى</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>مخطط المبيعات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#0d9488" 
                      strokeWidth={2}
                      name="المبيعات"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>المبيعات حسب الفئة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  {categoryData.length > 0 ? (
                    <>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {categoryData.map((_entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex flex-wrap justify-center gap-4 mt-4">
                        {categoryData.map((cat, index) => (
                          <div key={cat.name} className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            />
                            <span className="text-sm">{cat.name}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-500">
                      لا يوجد بيانات مبيعات فئات حالياً
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>أفضل المنتجات مبيعاً</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bestSellingProducts.length > 0 ? (
                    bestSellingProducts.map((product, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <div className="w-10 h-10 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center overflow-hidden border">
                            {product.image ? (
                              <img src={product.image} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <Package className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <span>{product.name}</span>
                        </div>
                        <div className="text-left">
                          <p className="font-medium">{product.revenue.toLocaleString()} ريال</p>
                          <p className="text-sm text-gray-500">{product.sales} مبيعة</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-gray-500">
                      لا يوجد مبيعات منتجات حالياً
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
