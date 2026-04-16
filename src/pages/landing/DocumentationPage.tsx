import { Book, Code, FileText, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const sections = [
  {
    title: 'البدء السريع',
    items: [
      { title: 'إنشاء حساب', desc: 'خطوات إنشاء حساب جديد' },
      { title: 'إعداد المتجر', desc: 'إعدادات المتجر الأساسية' },
      { title: 'إضافة أول منتج', desc: 'كيفية إضافة منتج جديد' },
    ],
  },
  {
    title: 'إدارة المنتجات',
    items: [
      { title: 'إضافة منتج', desc: 'خطوات إضافة منتج جديد' },
      { title: 'إدارة المخزون', desc: 'تتبع وإدارة المخزون' },
      { title: 'التصنيفات', desc: 'تنظيم المنتجات في تصنيفات' },
    ],
  },
  {
    title: 'إدارة الطلبات',
    items: [
      { title: 'معالجة الطلبات', desc: 'كيفية معالجة الطلبات الجديدة' },
      { title: 'الشحن', desc: 'إعدادات الشحن والتوصيل' },
      { title: 'الإرجاع', desc: 'سياسة الإرجاع والاستبدال' },
    ],
  },
  {
    title: 'التسويق',
    items: [
      { title: 'الكوبونات', desc: 'إنشاء وإدارة الكوبونات' },
      { title: 'التسويق بالعمولة', desc: 'إعداد نظام التسويق بالعمولة' },
      { title: 'البريد الإلكتروني', desc: 'حملات البريد الإلكتروني' },
    ],
  },
];

export default function DocumentationPage() {
  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">التوثيق</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            دليل شامل لاستخدام منصة Rork Store
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0d9488]/10 rounded-xl flex items-center justify-center">
                <Book className="w-6 h-6 text-[#0d9488]" />
              </div>
              <div>
                <h3 className="font-bold">الدليل الشامل</h3>
                <p className="text-sm text-gray-500">كل ما تحتاج معرفته</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Code className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold">API Reference</h3>
                <p className="text-sm text-gray-500">توثيق API للمطورين</p>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-bold">التغييرات</h3>
                <p className="text-sm text-gray-500">سجل التحديثات</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Documentation Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li 
                      key={i} 
                      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer group"
                    >
                      <div>
                        <p className="font-medium group-hover:text-[#0d9488]">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
