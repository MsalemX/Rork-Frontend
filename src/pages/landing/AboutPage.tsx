import { Store, Target, Users, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const stats = [
  { value: '+10,000', label: 'تاجر نشط' },
  { value: '+1M', label: 'طلب منجز' },
  { value: '99.9%', label: 'uptime' },
  { value: '24/7', label: 'دعم فني' },
];

const values = [
  {
    icon: Target,
    title: 'رسالتنا',
    description: 'تمكين التجار من بناء متاجر إلكترونية ناجحة بسهولة واحترافية',
  },
  {
    icon: Users,
    title: 'فريقنا',
    description: 'فريق متخصص من المطورين والمصممين والخبراء في التجارة الإلكترونية',
  },
  {
    icon: Award,
    title: 'جودتنا',
    description: 'نلتزم بأعلى معايير الجودة في كل ما نقدمه لعملائنا',
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">من نحن</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rork Store هي منصة التجارة الإلكترونية الرائدة في المنطقة العربية، 
            نساعد التجار على بناء متاجرهم الإلكترونية وتحقيق النجاح في عالم التجارة الرقمية.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold text-[#0d9488]">{stat.value}</p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">قيمنا</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#0d9488]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-[#0d9488]" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
