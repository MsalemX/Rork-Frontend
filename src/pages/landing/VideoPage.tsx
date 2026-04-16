import { Play, Clock, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const videos = [
  {
    title: 'كيفية إنشاء متجرك الأول',
    duration: '5:30',
    views: 12500,
    thumbnail: 'https://placehold.co/400x225/0d9488/ffffff?text=إنشاء+متجر',
  },
  {
    title: 'إدارة المنتجات والمخزون',
    duration: '8:15',
    views: 8900,
    thumbnail: 'https://placehold.co/400x225/3b82f6/ffffff?text=إدارة+المنتجات',
  },
  {
    title: 'معالجة الطلبات والشحن',
    duration: '6:45',
    views: 7200,
    thumbnail: 'https://placehold.co/400x225/f59e0b/ffffff?text=معالجة+الطلبات',
  },
  {
    title: 'إعداد طرق الدفع',
    duration: '4:20',
    views: 9800,
    thumbnail: 'https://placehold.co/400x225/10b981/ffffff?text=طرق+الدفع',
  },
  {
    title: 'التسويق بالكوبونات',
    duration: '7:10',
    views: 6500,
    thumbnail: 'https://placehold.co/400x225/ef4444/ffffff?text=التسويق',
  },
  {
    title: 'تحليلات وإحصائيات المتجر',
    duration: '9:00',
    views: 5400,
    thumbnail: 'https://placehold.co/400x225/8b5cf6/ffffff?text=التحليلات',
  },
];

export default function VideoPage() {
  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">فيديوهات تعليمية</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            تعلم كيفية استخدام المنصة من خلال فيديوهاتنا التعليمية
          </p>
        </div>
      </section>

      {/* Featured Video */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="overflow-hidden">
          <div className="relative">
            <img 
              src="https://placehold.co/800x450/0d9488/ffffff?text=فيديو+مميز"
              alt=""
              className="w-full"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <button className="w-20 h-20 bg-[#0d9488] rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white mr-1" />
              </button>
            </div>
          </div>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">دليلك الشامل لإنشاء متجر ناجح</h2>
            <p className="text-gray-600 mb-4">
              في هذا الفيديو الشامل، نشرح لك جميع خطوات إنشاء وإدارة متجرك الإلكتروني
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                15:30
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                25,000 مشاهدة
              </span>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Videos Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8">جميع الفيديوهات</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <div className="relative">
                <img 
                  src={video.thumbnail} 
                  alt=""
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-[#0d9488] rounded-full flex items-center justify-center">
                    <Play className="w-5 h-5 text-white mr-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </span>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold mb-2">{video.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {video.views.toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
