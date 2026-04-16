import { Code, Copy, Check, Terminal } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const endpoints = [
  { method: 'GET', path: '/api/v1/products', desc: 'جلب قائمة المنتجات' },
  { method: 'POST', path: '/api/v1/products', desc: 'إنشاء منتج جديد' },
  { method: 'GET', path: '/api/v1/products/:id', desc: 'جلب تفاصيل منتج' },
  { method: 'PUT', path: '/api/v1/products/:id', desc: 'تحديث منتج' },
  { method: 'DELETE', path: '/api/v1/products/:id', desc: 'حذف منتج' },
  { method: 'GET', path: '/api/v1/orders', desc: 'جلب قائمة الطلبات' },
  { method: 'POST', path: '/api/v1/orders', desc: 'إنشاء طلب جديد' },
  { method: 'GET', path: '/api/v1/customers', desc: 'جلب قائمة العملاء' },
];

const codeExample = `// جلب قائمة المنتجات
const response = await fetch('https://api.rork.store/v1/products', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
console.log(data);`;

export default function ApiPage() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">API</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            واجهة برمجية قوية لدمج متجرك مع تطبيقاتك
          </p>
        </div>
      </section>

      {/* API Key */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-to-r from-[#0d9488] to-[#14b8a6] text-white">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-4">مفتاح API</h2>
            <p className="mb-4">استخدم هذا المفتاح للوصول إلى API</p>
            <div className="flex gap-2">
              <code className="flex-1 bg-white/20 px-4 py-3 rounded-lg font-mono text-sm">
                rk_live_xxxxxxxxxxxxxxxx
              </code>
              <Button className="bg-white text-[#0d9488] hover:bg-white/90">
                <Copy className="w-4 h-4 ml-2" />
                نسخ
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Endpoints */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-6">نقاط النهاية</h2>
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {endpoints.map((endpoint, index) => (
                <div key={index} className="p-4 flex items-center gap-4">
                  <span className={`px-2 py-1 rounded text-xs font-mono ${
                    endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                    endpoint.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                    endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {endpoint.method}
                  </span>
                  <code className="font-mono text-sm">{endpoint.path}</code>
                  <span className="text-gray-500 text-sm mr-auto">{endpoint.desc}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Code Example */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-6">مثال على الاستخدام</h2>
        <Card>
          <CardContent className="p-0">
            <div className="flex items-center justify-between p-4 border-b bg-gray-50">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                <span className="font-medium">JavaScript</span>
              </div>
              <Button variant="ghost" size="sm" onClick={copyCode}>
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <pre className="p-4 overflow-x-auto">
              <code className="text-sm font-mono">{codeExample}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
