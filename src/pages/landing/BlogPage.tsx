import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { blogPosts } from '@/data/mockData';

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div className="space-y-20 py-12" dir="rtl">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">المدونة</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            آخر الأخبار والنصائح في عالم التجارة الإلكترونية
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <img 
                src={featuredPost.featuredImage} 
                alt=""
                className="w-full h-64 lg:h-full object-cover"
              />
              <CardContent className="p-8">
                <Badge className="mb-4">{featuredPost.category}</Badge>
                <h2 className="text-2xl font-bold mb-4">{featuredPost.title}</h2>
                <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{featuredPost.author.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">
                      {new Date(featuredPost.publishedAt || '').toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                </div>
                <button className="text-[#0d9488] font-medium flex items-center gap-2">
                  اقرأ المزيد
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </CardContent>
            </div>
          </Card>
        </section>
      )}

      {/* Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow">
              <img 
                src={post.featuredImage} 
                alt=""
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <Badge className="mb-2">{post.category}</Badge>
                <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{post.author.name}</span>
                  </div>
                  <span className="text-sm text-gray-400">
                    {new Date(post.publishedAt || '').toLocaleDateString('ar-SA')}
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
