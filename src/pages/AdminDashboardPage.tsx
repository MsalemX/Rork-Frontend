import { useState, useEffect } from 'react';
import {
  Store,
  Users,
  CreditCard,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  ShoppingBag,
  RefreshCw,
  Clock,
  Shield,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Settings,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import api from '@/services/api';
import { Link } from 'react-router-dom';

// ─── Types ────────────────────────────────────────────────────────────────────

interface DashboardStats {
  stores: { total: number; active: number; inactive: number; suspended: number };
  users: { total: number; admins: number; merchants: number; customers: number };
  subscriptions: { total: number; active: number; revenue: number };
  orders?: { total: number; pending: number; completed: number; cancelled: number };
  revenue_monthly?: { month: string; revenue: number }[];
  stores_monthly?: { month: string; count: number }[];
}

interface ActivityItem {
  id: string | number;
  type: 'store_new' | 'subscription_new' | 'payment_success' | 'system_alert' | 'user_joined';
  description: string;
  store_name?: string;
  amount?: number;
  created_at: string;
}

// ─── Fallback Data ────────────────────────────────────────────────────────────

const FALLBACK_STATS: DashboardStats = {
  stores: { total: 0, active: 0, inactive: 0, suspended: 0 },
  users: { total: 0, admins: 0, merchants: 0, customers: 0 },
  subscriptions: { total: 0, active: 0, revenue: 0 },
  revenue_monthly: [
    { month: 'يناير', revenue: 0 },
    { month: 'فبراير', revenue: 0 },
    { month: 'مارس', revenue: 0 },
    { month: 'أبريل', revenue: 0 },
    { month: 'مايو', revenue: 0 },
    { month: 'يونيو', revenue: 0 },
    { month: 'يوليو', revenue: 0 },
  ],
  stores_monthly: [
    { month: 'يناير', count: 0 },
    { month: 'فبراير', count: 0 },
    { month: 'مارس', count: 0 },
    { month: 'أبريل', count: 0 },
    { month: 'مايو', count: 0 },
    { month: 'يونيو', count: 0 },
    { month: 'يوليو', count: 0 },
  ],
};

const FALLBACK_ACTIVITY: ActivityItem[] = [
  {
    id: 1,
    type: 'system_alert',
    description: 'لا توجد أنشطة أخيرة متاحة حالياً',
    created_at: new Date().toISOString(),
  }
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function timeAgo(dateStr: string) {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return 'الآن';
  if (diff < 3600) return `منذ ${Math.floor(diff / 60)} د`;
  if (diff < 86400) return `منذ ${Math.floor(diff / 3600)} س`;
  return `منذ ${Math.floor(diff / 86400)} يوم`;
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  sub?: string;
  icon: React.ReactNode;
  iconBg: string;
  change?: number; // percentage change (positive = up)
  suffix?: string;
}

function StatCard({ title, value, sub, icon, iconBg, change, suffix }: StatCardProps) {
  const isPositive = change === undefined || change >= 0;
  return (
    <Card className="hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className={`w-11 h-11 ${iconBg} rounded-xl flex items-center justify-center shadow-sm`}>
            {icon}
          </div>
          {change !== undefined && (
            <span className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${
              isPositive
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
            }`}>
              {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {Math.abs(change)}%
            </span>
          )}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          {typeof value === 'number' ? value.toLocaleString('ar-SA') : value}
          {suffix && <span className="text-sm font-medium text-gray-500 mr-1">{suffix}</span>}
        </p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </CardContent>
    </Card>
  );
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 shadow-lg text-sm">
        <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }} className="font-semibold">
            {p.name}: {p.value.toLocaleString('ar-SA')} {p.name === 'الإيراد' ? 'ر.س' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchData = async (silent = false) => {
    if (!silent) setIsLoading(true);
    else setIsRefreshing(true);
    try {
      const [statsRes, activityRes] = await Promise.allSettled([
        api.admin.getDashboardStats(),
        api.admin.getRecentActivity(8),
      ]);

      if (statsRes.status === 'fulfilled' && statsRes.value?.data) {
        setStats(statsRes.value.data);
        setUsingFallback(false);
      } else {
        setStats(FALLBACK_STATS);
        setUsingFallback(true);
      }

      if (activityRes.status === 'fulfilled' && activityRes.value?.data?.length) {
        setActivity(activityRes.value.data);
      } else {
        setActivity(FALLBACK_ACTIVITY);
      }

      setLastUpdated(new Date());
    } catch {
      setStats(FALLBACK_STATS);
      setActivity(FALLBACK_ACTIVITY);
      setUsingFallback(true);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <div className="w-12 h-12 rounded-full border-4 border-[#1e40af] border-t-transparent animate-spin" />
        <p className="text-gray-500 text-sm">جاري تحميل البيانات…</p>
      </div>
    );
  }

  const s = stats!;

  // Build chart data — prefer API data, fallback to FALLBACK
  const revenueData = s.revenue_monthly || FALLBACK_STATS.revenue_monthly!;
  const storesData = s.stores_monthly || FALLBACK_STATS.stores_monthly!;

  // Merge for dual chart
  const combinedChartData = revenueData.map((r, i) => ({
    month: r.month,
    'الإيراد': r.revenue,
    'متاجر جديدة': storesData[i]?.count ?? 0,
  }));

  const storeHealthData = [
    { name: 'نشطة', value: s.stores.active, color: '#10b981' },
    { name: 'غير نشطة', value: s.stores.inactive, color: '#f59e0b' },
    { name: 'موقوفة', value: s.stores.suspended, color: '#ef4444' },
  ];

  const activeRate = s.stores.total > 0
    ? Math.round((s.stores.active / s.stores.total) * 100)
    : 0;

  const subscriptionRate = s.subscriptions.total > 0
    ? Math.round((s.subscriptions.active / s.subscriptions.total) * 100)
    : 0;

  return (
    <div className="space-y-6 fade-in" dir="rtl">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            إحصائيات المنصة
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">
            نظرة شاملة على أداء رورك وجميع متاجرها
          </p>
        </div>
        <div className="flex items-center gap-3">
          {usingFallback && (
            <Badge variant="outline" className="text-amber-600 border-amber-300 bg-amber-50 dark:bg-amber-900/20 gap-1 text-xs">
              <AlertCircle className="w-3 h-3" />
              بيانات تجريبية
            </Badge>
          )}
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            آخر تحديث: {lastUpdated.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchData(true)}
            disabled={isRefreshing}
            className="gap-2 text-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            تحديث
          </Button>
        </div>
      </div>

      {/* ── Primary KPI Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="إجمالي المتاجر"
          value={s.stores.total}
          sub={`${s.stores.active} نشط · ${s.stores.inactive} غير نشط`}
          icon={<Store className="w-5 h-5 text-white" />}
          iconBg="bg-gradient-to-br from-teal-500 to-teal-600"
          change={12}
        />
        <StatCard
          title="إيرادات الاشتراكات"
          value={s.subscriptions.revenue.toLocaleString('ar-SA')}
          sub={`${s.subscriptions.active} اشتراك نشط`}
          icon={<TrendingUp className="w-5 h-5 text-white" />}
          iconBg="bg-gradient-to-br from-emerald-500 to-emerald-600"
          change={8.5}
          suffix="ر.س"
        />
        <StatCard
          title="مستخدمو المنصة"
          value={s.users.total}
          sub={`${s.users.merchants} تاجر · ${s.users.customers} عميل`}
          icon={<Users className="w-5 h-5 text-white" />}
          iconBg="bg-gradient-to-br from-violet-500 to-violet-600"
          change={5.2}
        />
        <StatCard
          title="الاشتراكات النشطة"
          value={s.subscriptions.active}
          sub={`من أصل ${s.subscriptions.total} اشتراك (${subscriptionRate}%)`}
          icon={<CreditCard className="w-5 h-5 text-white" />}
          iconBg="bg-gradient-to-br from-blue-500 to-blue-600"
          change={3.1}
        />
      </div>

      {/* ── Secondary KPI: Orders (if available) ── */}
      {s.orders && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.orders.total.toLocaleString('ar-SA')}</p>
              <p className="text-xs text-gray-500">إجمالي الطلبات</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.orders.pending.toLocaleString('ar-SA')}</p>
              <p className="text-xs text-gray-500">قيد التنفيذ</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.orders.completed.toLocaleString('ar-SA')}</p>
              <p className="text-xs text-gray-500">مكتملة</p>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.orders.cancelled.toLocaleString('ar-SA')}</p>
              <p className="text-xs text-gray-500">ملغاة</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Charts Row ── */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Revenue area chart (2/3) */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-gray-900 dark:text-white flex items-center justify-between">
              إيرادات المنصة
              <span className="text-xs font-normal text-gray-400">آخر 7 أشهر</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={combinedChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevAdmin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1e40af" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#1e40af" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorStoresAdmin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis
                    yAxisId="left"
                    tick={{ fontSize: 11, fill: '#9ca3af' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => v >= 1000 ? `${v / 1000}k` : v}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 11, fill: '#9ca3af' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="الإيراد"
                    stroke="#1e40af"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevAdmin)"
                    dot={{ r: 3, fill: '#1e40af' }}
                    activeDot={{ r: 5 }}
                  />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="متاجر جديدة"
                    stroke="#0d9488"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorStoresAdmin)"
                    dot={{ r: 3, fill: '#0d9488' }}
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-6 mt-2 text-xs text-gray-500 justify-center">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#1e40af] rounded inline-block" /> الإيراد (ر.س)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#0d9488] rounded inline-block" /> متاجر جديدة</span>
            </div>
          </CardContent>
        </Card>

        {/* Store health (1/3) */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-gray-900 dark:text-white">
              حالة المتاجر
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Active rate ring */}
            <div className="flex flex-col items-center py-2">
              <div className="relative w-28 h-28">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="12" />
                  <circle
                    cx="50" cy="50" r="40" fill="none"
                    stroke="#10b981" strokeWidth="12"
                    strokeDasharray={`${activeRate * 2.51} 251`}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{activeRate}%</span>
                  <span className="text-[10px] text-gray-400">نشطة</span>
                </div>
              </div>
            </div>

            {/* Bars */}
            <div className="h-[100px]" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={storeHealthData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} width={50} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                    {storeHealthData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="space-y-2 text-sm">
              {storeHealthData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-600 dark:text-gray-400">{item.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Bottom Row: Recent Activity + User Summary ── */}
      <div className="grid gap-6 lg:grid-cols-3">

      {/* ── Bottom Row: User Summary ── */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* User Summary (Full row width now) */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-900 dark:text-white flex items-center justify-between">
              ملخص المستخدمين على المنصة
              <Link to="/admin/users">
                <Button variant="ghost" size="sm" className="text-xs gap-1 text-gray-500 hover:text-gray-900">
                  إدارة الجميع <ExternalLink className="w-3 h-3" />
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'إجمالي المستخدمين', value: s.users.total, color: 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white', barColor: 'bg-gray-400' },
                { label: 'مدراء النظام', value: s.users.admins, color: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400', barColor: 'bg-red-500' },
                { label: 'التجار', value: s.users.merchants, color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400', barColor: 'bg-blue-500' },
                { label: 'العملاء', value: s.users.customers, color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400', barColor: 'bg-emerald-500' },
              ].map((item) => {
                const pct = s.users.total > 0 ? (item.value / s.users.total) * 100 : 0;
                return (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                      <span className={`font-bold px-2 py-0.5 rounded-md text-sm ${item.color}`}>
                        {item.value.toLocaleString('ar-SA')}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.barColor} rounded-full transition-all duration-700`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
      </div>

      {/* ── Quick Actions ── */}
      <Card>
        <CardContent className="p-5">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">إجراءات سريعة</p>
          <div className="flex flex-wrap gap-2">
            {[
              { to: '/admin/stores', label: 'إدارة المتاجر', icon: <Store className="w-4 h-4" /> },
              { to: '/admin/users', label: 'إدارة المستخدمين', icon: <Users className="w-4 h-4" /> },
              { to: '/admin/subscriptions', label: 'الباقات والاشتراكات', icon: <CreditCard className="w-4 h-4" /> },
              { to: '/admin/settings', label: 'إعدادات المنصة', icon: <Settings className="w-4 h-4" /> },
            ].map((item) => (
              <Link key={item.to} to={item.to}>
                <Button variant="outline" size="sm" className="gap-2 text-sm">
                  {item.icon}
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
