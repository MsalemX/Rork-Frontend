import { useState } from 'react';
import { Search, Book, MessageCircle, Video, FileText, ChevronLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

const categories = [
  {
    icon: Book,
    title: 'البدء السريع',
    articles: ['كيفية إنشاء متجر', 'إعداد الدفع', 'إضافة منتجات'],
  },
  {
    icon: MessageCircle,
    title: 'إدارة الطلبات',
    articles: ['معالجة الطلبات', 'الشحن والتوصيل', 'الإرجاع والاستبدال'],
  },
  {
    icon: FileText,
    title: 'المنتجات',
    articles: ['إضافة منتج', 'إدارة المخزون', 'التصنيفات'],
  },
  {
    icon: Video,
    title: 'التسويق',
    articles: ['الكوبونات', 'التسويق بالعمولة', 'البريد الإلكتروني'],
  },
];

const faqs = [
  {
    q: 'كيف أبدأ في إنشاء متجر؟',
    a: 'يمكنك البدء بالتسجيل مجاناً واتباع خطوات الإعداد السريع لإنشاء متجرك في دقائق.',
  },
  {
    q: 'ما هي طرق الدفع المدعومة؟',
    a: 'ندعم جميع طرق الدفع المحلية والعالمية بما فيها مدى، Visa، Mastercard، Apple Pay، والدفع عند الاستلام.',
  },
  {
    q: 'هل يمكنني ربط دوميني الخاص؟',
    a: 'نعم، يمكنك ربط دومينك الخاص بسهولة من خلال إعدادات الدومين في لوحة التحكم.',
  },
  {
    q: 'كيف أتواصل مع الدعم الفني؟',
    a: 'يمكنك التواصل معنا عبر التذاكر في لوحة التحكم أو عبر البريد الإلكتروني support@rork.store',
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">مركز المساعدة</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            ابحث عن إجابات لأسئلتك أو تواصل مع فريق الدعم
          </p>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="البحث في المقالات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-12 py-6 text-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-[#0d9488]/10 rounded-xl flex items-center justify-center mb-4">
                  <cat.icon className="w-6 h-6 text-[#0d9488]" />
                </div>
                <h3 className="font-bold mb-3">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.articles.map((article, i) => (
                    <li key={i} className="text-sm text-gray-600 hover:text-[#0d9488] cursor-pointer">
                      {article}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center mb-8">الأسئلة الشائعة</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <h3 className="font-bold mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">لم تجد ما تبحث عنه؟</h2>
          <p className="text-gray-600 mb-6">
            فريق الدعم الفني متاح على مدار الساعة لمساعدتك
          </p>
          <div className="flex justify-center gap-4">
            <a href="mailto:support@rork.store" className="text-[#0d9488] font-medium">
              support@rork.store
            </a>
            <span className="text-gray-400">|</span>
            <span>9200XXXXX</span>
          </div>
        </div>
      </section>
    </div>
  );
}
