import { TrendingUp, DollarSign, Link2, BarChart3, ArrowLeft, Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const benefits = [
  'عمولة 10% على كل عملية بيع',
  'تتبع دقيق للإحالات',
  'دفعات شهرية',
  'مواد تسويقية جاهزة',
  'دعم فني مخصص',
  'لوحة تحكم خاصة',
];

const stats = [
  { value: '10%', label: 'نسبة العمولة' },
  { value: '+500', label: 'مسوق نشط' },
  { value: '2M+', label: 'ريال عمولات مدفوعة' },
];

export default function MarketersPage() {
  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-6">
              برنامج التسويق بالعمولة
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              اكسب عمولات مجزية من خلال الترويج لمنصة Rork Store
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/auth">
                <Button size="lg" className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
                  انضم الآن
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <p className="text-3xl font-bold text-[#0d9488]">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">كيف يعمل؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Link2, title: '1. احصل على رابطك', desc: 'سجل واحصل على رابط الإحالة الخاص بك' },
              { icon: TrendingUp, title: '2. شارك الرابط', desc: 'شارك رابطك مع جمهورك على مختلف القنوات' },
              { icon: DollarSign, title: '3. اكسب العمولة', desc: 'احصل على عمولة 10% من كل عملية بيع' },
            ].map((step, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#0d9488]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-[#0d9488]" />
                  </div>
                  <h3 className="font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center mb-12">مزايا البرنامج</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-3 p-4 border rounded-lg">
              <Check className="w-5 h-5 text-[#0d9488]" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
