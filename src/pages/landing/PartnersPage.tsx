import { Handshake, TrendingUp, Users, DollarSign, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const benefits = [
  {
    icon: TrendingUp,
    title: 'نمو مشترك',
    description: 'ساعد عملائك في النمو وحقق نمواً مشتركاً',
  },
  {
    icon: DollarSign,
    title: 'عمولات مجزية',
    description: 'احصل على عمولات تنافسية على كل عميل تجلبه',
  },
  {
    icon: Users,
    title: 'دعم مخصص',
    description: 'فريق دعم مخصص للشركاء',
  },
  {
    icon: Handshake,
    title: 'شراكة طويلة الأمد',
    description: 'بناء علاقة شراكة مستدامة',
  },
];

const partners = [
  { name: 'شركة التقنية', logo: 'https://placehold.co/150x80/e5e7eb/374151?text=Tech' },
  { name: 'وكالة التسويق', logo: 'https://placehold.co/150x80/e5e7eb/374151?text=Marketing' },
  { name: 'استضافة السحابة', logo: 'https://placehold.co/150x80/e5e7eb/374151?text=Cloud' },
  { name: 'بوابة الدفع', logo: 'https://placehold.co/150x80/e5e7eb/374151?text=Payment' },
];

export default function PartnersPage() {
  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">برنامج الشركاء</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            انضم إلى برنامج شركائنا وكن جزءاً من نجاحنا المشترك
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
              انضم الآن
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">مزايا الشراكة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#0d9488]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-[#0d9488]" />
                  </div>
                  <h3 className="font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center mb-12">شركاؤنا</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="flex items-center justify-center">
              <img 
                src={partner.logo} 
                alt={partner.name}
                className="max-h-20 opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
