import { Link } from 'react-router-dom';
import {
  Store,
  ShoppingCart,
  TrendingUp,
  Shield,
  Headphones,
  Smartphone,
  Check,
  ArrowLeft,
  Star,
  Quote,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EditableElement } from '@/components/ui/EditableElement';
import { useThemeEditor } from '@/contexts/ThemeEditorContext';

const features = [
  {
    icon: ShoppingCart,
    title: 'إدارة سهلة',
    description: 'أدر منتجاتك وطلباتك بكل سهولة من لوحة تحكم واحدة',
  },
  {
    icon: TrendingUp,
    title: 'تقارير متقدمة',
    description: 'احصل على تحليلات وإحصائيات دقيقة لأداء متجرك',
  },
  {
    icon: Shield,
    title: 'أمان وحماية',
    description: 'حماية كاملة لبياناتك وبيانات عملائك مع شهادة SSL',
  },
  {
    icon: Headphones,
    title: 'دعم 24/7',
    description: 'فريق دعم فني متاح على مدار الساعة لمساعدتك',
  },
  {
    icon: Smartphone,
    title: 'تصميم متجاوب',
    description: 'متجرك يعمل بشكل مثالي على جميع الأجهزة',
  },
  {
    icon: Store,
    title: 'قوالب احترافية',
    description: 'اختر من مجموعة واسعة من القوالب الجاهزة',
  },
];

const testimonials = [
  {
    name: 'أحمد محمد',
    role: 'صاحب متجر أناقة',
    content: 'أفضل منصة استخدمتها لإدارة متجري الإلكتروني. سهلة الاستخدام وتحتوي على كل الميزات التي أحتاجها.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
  },
  {
    name: 'سارة الأحمد',
    role: 'صاحبة متجر جمال',
    content: 'الدعم الفني رائع وسريع الاستجابة. ساعدوني في حل جميع مشاكلي بشكل احترافي.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara',
  },
  {
    name: 'خالد العمري',
    role: 'صاحب متجر إلكتروني',
    content: 'التقارير والتحليلات ساعدتني كثيراً في فهم عملائي وتحسين مبيعاتي.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled',
  },
];

const plans = [
  {
    name: 'البداية',
    price: 99,
    features: ['100 منتج', '2 موظفين', '5 GB تخزين', 'دعم بالبريد'],
  },
  {
    name: 'الاحترافية',
    price: 299,
    popular: true,
    features: ['1000 منتج', '10 موظفين', '50 GB تخزين', 'دعم مباشر', 'تقارير متقدمة'],
  },
  {
    name: 'الأعمال',
    price: 699,
    features: ['منتجات غير محدودة', '50 موظف', '500 GB تخزين', 'دعم 24/7', 'API'],
  },
];

export default function LandingPage() {
  return (
    <div className="space-y-20" dir="rtl">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-[#0d9488]/10 text-[#0d9488]">
                <EditableElement id="landing.hero.badge" value="منصة التجارة الإلكترونية الشاملة" />
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                <EditableElement id="landing.hero.title1" value="أنشئ متجرك الإلكتروني" />
                <span className="text-[#0d9488]">
                  <EditableElement id="landing.hero.title2" value=" في دقائق" />
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                <EditableElement id="landing.hero.description" value="منصة متكاملة لإدارة متجرك الإلكتروني بكل سهولة واحترافية. ابدأ رحلتك في عالم التجارة الإلكترونية الآن." />
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth">
                  <Button size="lg" className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
                    <EditableElement id="landing.hero.cta_primary" value="ابدأ مجاناً" />
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/features">
                  <Button size="lg" variant="outline">
                    <EditableElement id="landing.hero.cta_secondary" value="تعرف على المزيد" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <EditableElement 
                id="landing.hero.image" 
                type="image" 
                value="https://placehold.co/600x500/0d9488/ffffff?text=Dashboard+Preview" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">كل ما تحتاجه لنجاح متجرك</h2>
            <p className="text-gray-600">ميزات شاملة تلبي جميع احتياجات تجارتك الإلكترونية</p>
          </div>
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
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">آراء عملائنا</h2>
            <p className="text-gray-600">شاهد ما يقوله عملاؤنا عن تجربتهم معنا</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="relative">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-[#0d9488]/20 absolute top-4 right-4" />
                  <p className="text-gray-600 mb-6 pt-4">{testimonial.content}</p>
                  <div className="flex items-center gap-3">
                    <img 
                      src={testimonial.avatar} 
                      alt=""
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">اختر خطتك المناسبة</h2>
            <p className="text-gray-600">خطط مرنة تناسب جميع احتياجات عملك</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`${plan.popular ? 'ring-2 ring-[#0d9488]' : ''}`}>
                <CardContent className="p-6">
                  {plan.popular && (
                    <Badge className="bg-[#0d9488] mb-4">الأكثر شيوعاً</Badge>
                  )}
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-500"> ريال/شهر</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-[#0d9488]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/auth">
                    <Button 
                      className={`w-full ${
                        plan.popular 
                          ? 'bg-[#0d9488] hover:bg-[#0f766e]' 
                          : 'bg-gray-900 hover:bg-gray-800'
                      }`}
                    >
                      ابدأ الآن
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">جاهز لبدء رحلتك؟</h2>
          <p className="text-gray-600 mb-8">
            انضم لأكثر من 10,000 تاجر وابدأ متجرك الإلكتروني اليوم
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
              ابدأ مجاناً
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
