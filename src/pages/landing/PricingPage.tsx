import { Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { subscriptionPlans } from '@/data/mockData';

export default function PricingPage() {
  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">خطط الأسعار</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اختر الخطة المناسبة لاحتياجات عملك. ترقية أو تخفيض في أي وقت.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {subscriptionPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`${plan.isPopular ? 'ring-2 ring-[#0d9488] scale-105' : ''} ${
                plan.isEnterprise ? 'bg-gray-900 text-white' : ''
              }`}
            >
              <CardContent className="p-6">
                <div className="mb-4">
                  {plan.isPopular && (
                    <Badge className="bg-[#0d9488] mb-2">الأكثر شيوعاً</Badge>
                  )}
                  {plan.isEnterprise && (
                    <Badge className="bg-white text-gray-900 mb-2">مؤسسات</Badge>
                  )}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                </div>
                <div className="mb-6">
                  {plan.price > 0 ? (
                    <>
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-gray-500"> ريال/شهر</span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold">تواصل معنا</span>
                  )}
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.slice(0, 6).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className={`w-5 h-5 ${plan.isEnterprise ? 'text-white' : 'text-[#0d9488]'}`} />
                      <span className="text-sm">
                        {feature.name}
                        {feature.limit && (
                          <span className="text-gray-500">: {feature.limit}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/auth">
                  <Button 
                    className={`w-full ${
                      plan.isPopular 
                        ? 'bg-[#0d9488] hover:bg-[#0f766e]' 
                        : plan.isEnterprise
                        ? 'bg-white text-gray-900 hover:bg-gray-100'
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                  >
                    {plan.isEnterprise ? 'تواصل معنا' : 'ابدأ الآن'}
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center mb-8">الأسئلة الشائعة</h2>
        <div className="space-y-4">
          {[
            { q: 'هل يمكنني تغيير خطتي لاحقاً؟', a: 'نعم، يمكنك الترقية أو التخفيض في أي وقت.' },
            { q: 'هل هناك فترة تجريبية؟', a: 'نعم، نقدم 14 يوم تجربة مجانية مع جميع المميزات.' },
            { q: 'ما طرق الدفع المتاحة؟', a: 'نقبل جميع البطاقات الائتمانية ومدى وApple Pay.' },
          ].map((item, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <h3 className="font-bold mb-2">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
