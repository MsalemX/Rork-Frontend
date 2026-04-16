import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Check, X, Sparkles, Zap, Building2 } from 'lucide-react';
import { toast } from 'sonner';

const plans = [
  {
    id: 'basic',
    name: 'أساسي',
    nameEn: 'Basic',
    description: 'مناسب للمبتدئين',
    monthlyPrice: 99,
    yearlyPrice: 990,
    icon: Zap,
    features: [
      { text: 'حتى 100 منتج', included: true },
      { text: '2 موظف', included: true },
      { text: 'متجر واحد', included: true },
      { text: '5GB تخزين', included: true },
      { text: 'تحليلات أساسية', included: true },
      { text: 'دعم بالبريد', included: true },
      { text: 'تقارير متقدمة', included: false },
      { text: 'أتمتة التسويق', included: false },
      { text: 'نظام العمولات', included: false },
      { text: 'دعم 24/7', included: false },
    ]
  },
  {
    id: 'pro',
    name: 'احترافي',
    nameEn: 'Pro',
    description: 'الأكثر شعبية',
    monthlyPrice: 299,
    yearlyPrice: 2990,
    icon: Sparkles,
    popular: true,
    features: [
      { text: 'حتى 1000 منتج', included: true },
      { text: '10 موظفين', included: true },
      { text: '3 متاجر', included: true },
      { text: '50GB تخزين', included: true },
      { text: 'تحليلات متقدمة', included: true },
      { text: 'دعم بالبريد والدردشة', included: true },
      { text: 'تقارير متقدمة', included: true },
      { text: 'أتمتة التسويق', included: true },
      { text: 'نظام العمولات', included: true },
      { text: 'دعم 24/7', included: false },
    ]
  },
  {
    id: 'enterprise',
    name: 'مؤسسي',
    nameEn: 'Enterprise',
    description: 'للشركات الكبيرة',
    monthlyPrice: 999,
    yearlyPrice: 9990,
    icon: Building2,
    features: [
      { text: 'منتجات غير محدودة', included: true },
      { text: 'موظفين غير محدودين', included: true },
      { text: 'متاجر غير محدودة', included: true },
      { text: '500GB تخزين', included: true },
      { text: 'تحليلات مؤسسية', included: true },
      { text: 'دعم ذو أولوية', included: true },
      { text: 'تقارير مخصصة', included: true },
      { text: 'تكاملات مخصصة', included: true },
      { text: 'مدير حساب مخصص', included: true },
      { text: 'دعم 24/7', included: true },
    ]
  }
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  const handleSubscribe = (planId: string) => {
    toast.success(`تم اختيار الخطة ${planId}. جاري التوجيه إلى صفحة الدفع...`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">خطط الأسعار</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          اختر الخطة المناسبة لاحتياجاتك. يمكنك الترقية أو التنزيل في أي وقت.
        </p>
        
        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm ${!isYearly ? 'font-medium' : 'text-muted-foreground'}`}>
            شهري
          </span>
          <Switch checked={isYearly} onCheckedChange={setIsYearly} />
          <span className={`text-sm ${isYearly ? 'font-medium' : 'text-muted-foreground'}`}>
            سنوي
            <Badge variant="secondary" className="mr-2">وفر 20%</Badge>
          </span>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
          const isHovered = hoveredPlan === plan.id;
          
          return (
            <Card 
              key={plan.id}
              className={`relative overflow-hidden transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-primary shadow-xl scale-105' : ''
              } ${isHovered ? 'shadow-lg -translate-y-1' : ''}`}
              onMouseEnter={() => setHoveredPlan(plan.id)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 left-0 bg-primary text-white text-center py-1 text-sm font-medium">
                  الأكثر شعبية
                </div>
              )}
              
              <CardHeader className={`${plan.popular ? 'pt-10' : ''}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    plan.popular ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{plan.nameEn}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold">{price}</span>
                    <span className="text-muted-foreground">ر.س</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    / {isYearly ? 'سنوياً' : 'شهرياً'}
                  </p>
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      {feature.included ? (
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className={`text-sm ${feature.included ? '' : 'text-muted-foreground'}`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full"
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => handleSubscribe(plan.id)}
                >
                  اشترك الآن
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* FAQ */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>الأسئلة الشائعة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="font-medium mb-1">هل يمكنني تغيير خطتي لاحقاً؟</p>
              <p className="text-sm text-muted-foreground">
                نعم، يمكنك الترقية أو التنزيل في أي وقت. سيتم احتساب الفرق تلقائياً.
              </p>
            </div>
            <div>
              <p className="font-medium mb-1">هل هناك فترة تجريبية؟</p>
              <p className="text-sm text-muted-foreground">
                نعم، نقدم 14 يوم تجريبي مجاني لجميع الخطط.
              </p>
            </div>
            <div>
              <p className="font-medium mb-1">ما طرق الدفع المتاحة؟</p>
              <p className="text-sm text-muted-foreground">
                ندعم جميع البطاقات الائتمانية، مدى، Apple Pay، وGoogle Pay.
              </p>
            </div>
            <div>
              <p className="font-medium mb-1">هل يمكنني إلغاء اشتراكي؟</p>
              <p className="text-sm text-muted-foreground">
                نعم، يمكنك الإلغاء في أي وقت دون أي رسوم إضافية.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
