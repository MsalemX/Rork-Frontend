import { 
  ShoppingCart, 
  TrendingUp, 
  Shield, 
  Headphones, 
  Smartphone, 
  Store,
  Palette,
  Globe,
  CreditCard,
  Truck,
  Users,
  BarChart3,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: ShoppingCart,
    title: 'إدارة المنتجات',
    description: 'أدر آلاف المنتجات بسهولة مع دعم المتغيرات والمخزون',
  },
  {
    icon: TrendingUp,
    title: 'تقارير متقدمة',
    description: 'احصل على تحليلات دقيقة لأداء متجرك ومبيعاتك',
  },
  {
    icon: Shield,
    title: 'أمان وحماية',
    description: 'حماية كاملة مع شهادة SSL مجانية ونظام أمان متقدم',
  },
  {
    icon: Headphones,
    title: 'دعم فني 24/7',
    description: 'فريق دعم متاح على مدار الساعة لمساعدتك',
  },
  {
    icon: Smartphone,
    title: 'تصميم متجاوب',
    description: 'متجرك يعمل بشكل مثالي على جميع الأجهزة',
  },
  {
    icon: Store,
    title: 'قوالب احترافية',
    description: 'اختر من مجموعة واسعة من القوالب الجاهزة والقابلة للتخصيص',
  },
  {
    icon: Palette,
    title: 'تخصيص كامل',
    description: 'خصص مظهر متجرك بالكامل بدون معرفة برمجية',
  },
  {
    icon: Globe,
    title: 'دومين مخصص',
    description: 'اربط دومينك الخاص بسهولة واحترافية',
  },
  {
    icon: CreditCard,
    title: 'مدفوعات آمنة',
    description: 'دعم جميع طرق الدفع المحلية والعالمية',
  },
  {
    icon: Truck,
    title: 'إدارة الشحن',
    description: 'تكامل مع شركات الشحن المحلية والعالمية',
  },
  {
    icon: Users,
    title: 'إدارة العملاء',
    description: 'نظام CRM متكامل لإدارة علاقاتك مع العملاء',
  },
  {
    icon: BarChart3,
    title: 'تحليلات متقدمة',
    description: 'تتبع سلوك الزوار وتحليل أداء المتجر',
  },
];

export default function FeaturesPage() {
  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">مميزات المنصة</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            كل ما تحتاجه لبناء وإدارة متجر إلكتروني ناجح في مكان واحد
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-[#0d9488]/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-[#0d9488]" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
