import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    category: 'البدء',
    questions: [
      {
        q: 'كيف أبدأ في إنشاء متجر؟',
        a: 'يمكنك البدء بالتسجيل مجاناً في المنصة، ثم اتباع خطوات الإعداد السريع لإنشاء متجرك في دقائق.',
      },
      {
        q: 'هل يوجد فترة تجريبية؟',
        a: 'نعم، نقدم 14 يوماً تجربة مجانية مع جميع مميزات خطة الاحترافية.',
      },
      {
        q: 'هل أحتاج إلى خبرة تقنية؟',
        a: 'لا، منصتنا مصممة لتكون سهلة الاستخدام للجميع دون الحاجة لخبرة تقنية.',
      },
    ],
  },
  {
    category: 'الأسعار والدفع',
    questions: [
      {
        q: 'ما هي خطط الأسعار المتاحة؟',
        a: 'نقدم عدة خطط: البداية (99 ريال/شهر)، الاحترافية (299 ريال/شهر)، والأعمال (699 ريال/شهر).',
      },
      {
        q: 'هل يمكنني تغيير خطتي؟',
        a: 'نعم، يمكنك الترقية أو التخفيض في أي وقت.',
      },
      {
        q: 'ما هي طرق الدفع المدعومة؟',
        a: 'نقبل جميع البطاقات الائتمانية، مدى، Apple Pay، والدفع عند الاستلام.',
      },
    ],
  },
  {
    category: 'المنتجات والمخزون',
    questions: [
      {
        q: 'كم عدد المنتجات التي يمكنني إضافتها؟',
        a: 'يعتمد على خطتك: البداية (100 منتج)، الاحترافية (1000 منتج)، الأعمال (غير محدود).',
      },
      {
        q: 'هل يمكنني استيراد المنتجات بكميات؟',
        a: 'نعم، يمكنك استيراد المنتجات عبر ملف Excel أو CSV.',
      },
      {
        q: 'كيف يتم إدارة المخزون؟',
        a: 'المنصة تتبع المخزون تلقائياً وتنبهك عند نفاد المنتجات.',
      },
    ],
  },
  {
    category: 'الشحن والتوصيل',
    questions: [
      {
        q: 'هل يمكنني ربط شركات شحن؟',
        a: 'نعم، ندعم الربط مع معظم شركات الشحن المحلية والعالمية.',
      },
      {
        q: 'كيف يتم حساب تكلفة الشحن؟',
        a: 'يمكنك إعداد قواعد الشحن بناءً على الوزن، المنطقة، أو المبلغ الإجمالي.',
      },
    ],
  },
  {
    category: 'الدعم الفني',
    questions: [
      {
        q: 'كيف يمكنني التواصل مع الدعم الفني؟',
        a: 'يمكنك التواصل معنا عبر التذاكر في لوحة التحكم، البريد الإلكتروني، أو الهاتف.',
      },
      {
        q: 'ما هي ساعات عمل الدعم الفني؟',
        a: 'الدعم الفني متاح 24/7 لخطط الاحترافية والأعمال.',
      },
    ],
  },
];

export default function FaqPage() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="py-12" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-center">الأسئلة الشائعة</h1>
        <p className="text-gray-600 text-center mb-12">
          إجابات على الأسئلة الأكثر شيوعاً
        </p>

        <div className="space-y-8">
          {faqs.map((category, catIndex) => (
            <div key={catIndex}>
              <h2 className="text-xl font-bold mb-4">{category.category}</h2>
              <div className="space-y-2">
                {category.questions.map((item, qIndex) => {
                  const id = `${catIndex}-${qIndex}`;
                  const isOpen = openItems.includes(id);
                  
                  return (
                    <div key={qIndex} className="border rounded-lg">
                      <button
                        onClick={() => toggleItem(id)}
                        className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
                      >
                        <span className="font-medium text-right">{item.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4">
                          <p className="text-gray-600">{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
