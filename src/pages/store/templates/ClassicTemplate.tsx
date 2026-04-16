import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ShoppingBag, ArrowLeft, Star, Zap, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { EditableContent } from '@/components/shared/EditableContent';

export interface StoreTemplateProps {
  store: any;
  slug: string;
  products: any[];
  categories: any[];
  addToCart: (product: any) => void;
  settings: any;
  editMode?: boolean;
  onSave?: (id: string, newValue: string) => void;
}

export default function ClassicTemplate({ 
  store, 
  slug, 
  products, 
  categories, 
  addToCart, 
  settings, 
  editMode = false, 
  onSave = () => {} 
}: StoreTemplateProps) {
  const [selectedCategory, setSelectedCategory] = useState<any>(null);

  const safeProducts = products || [];
  const safeCategories = categories || [];

  const featuredProducts = safeProducts.filter((p: any) => p?.featured).slice(0, 4);
  const sortedProducts = [...safeProducts].sort((a: any) => (a?.id || 0) - (a?.id || 0));

  const displayedProducts = selectedCategory
    ? sortedProducts.filter(p => String(p.category_id) === String(selectedCategory) || String(p.category?.id) === String(selectedCategory)).slice(0, 4)
    : sortedProducts.slice(0, 4);

  const heroTitle = settings?.heroTitle || store?.name || 'متجر رورك';
  const heroSubtitle = settings?.heroSubtitle || store?.description || 'استمتع بتجربة تسوق فريدة مع أفضل المنتجات المختارة بعناية لتناسب ذوقك.';
  const badgeText = settings?.badgeText || 'أهلاً بكم في متجرنا الرسمي';

  // Trust Stats
  const trustStats = [
    { id: 'heroStat1Num', idLabel: 'heroStat1Label', num: settings?.heroStat1Num || '100%', label: settings?.heroStat1Label || 'ضمان الجودة' },
    { id: 'heroStat2Num', idLabel: 'heroStat2Label', num: settings?.heroStat2Num || '24/7', label: settings?.heroStat2Label || 'دعم متواصل' },
    { id: 'heroStat3Num', idLabel: 'heroStat3Label', num: settings?.heroStat3Num || 'آمن', label: settings?.heroStat3Label || 'دفع مؤمن' },
  ];

  // Why Choose Us Features
  const features = [
    { idTitle: 'feat1Title', idDesc: 'feat1Desc', title: settings?.feat1Title || 'جودة عالية', desc: settings?.feat1Desc || 'جميع منتجاتنا مضمونة وبأعلى معايير الجودة العالمية.', icon: Zap },
    { idTitle: 'feat2Title', idDesc: 'feat2Desc', title: settings?.feat2Title || 'توصيل سريع', desc: settings?.feat2Desc || 'نعمل بجهد لضمان وصول طلبك في أسرع وقت ممكن إلى باب منزلك.', icon: ShoppingBag },
    { idTitle: 'feat3Title', idDesc: 'feat3Desc', title: settings?.feat3Title || 'سعر منافس', desc: settings?.feat3Desc || 'أفضل الأسعار والعروض الحصرية التي لن تجدها في أي مكان آخر.', icon: Star },
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section - Premium Split Layout */}
      <section className="relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--theme-primary)]/8 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-20 w-64 h-64 bg-[var(--theme-secondary)]/8 rounded-full blur-3xl -z-0 pointer-events-none" />

        <div className="container mx-auto px-4 pt-8 pb-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 bg-[var(--theme-primary)]/[0.04] dark:bg-[var(--theme-primary)]/[0.08] rounded-[2.5rem] p-8 sm:p-12 lg:p-16">

            {/* Text Content */}
            <div className="flex-1 w-full">
              <EditableContent
                id="badgeText"
                type="text"
                value={badgeText}
                editMode={editMode}
                onSave={onSave}
                label="نص الشارة"
                className="mb-8"
              >
                <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-900 shadow-sm border border-[var(--theme-primary)]/20 text-[var(--theme-primary)] rounded-full py-2 px-5 text-sm font-bold">
                  <span className="w-2 h-2 rounded-full bg-[var(--theme-primary)] animate-pulse"></span>
                  {badgeText}
                </div>
              </EditableContent>

              <EditableContent
                id="heroTitle"
                type="text"
                value={heroTitle}
                editMode={editMode}
                onSave={onSave}
                label="العنوان الرئيسي"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 leading-[1.15] text-gray-900 dark:text-white tracking-tight">
                  {heroTitle}
                </h1>
              </EditableContent>

              <EditableContent
                id="heroSubtitle"
                type="textarea"
                value={heroSubtitle}
                editMode={editMode}
                onSave={onSave}
                label="الوصف الفرعي"
              >
                <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-lg">
                  {heroSubtitle}
                </p>
              </EditableContent>

              <div className="flex flex-wrap items-center gap-4">
                <Link to={`/store/${slug}/products`}>
                  <Button size="lg" className="bg-[var(--theme-primary)] text-white hover:opacity-90 font-bold px-8 h-13 rounded-2xl shadow-lg hover:-translate-y-0.5 transition-all">
                    تسوق الآن
                    <ShoppingBag className="w-5 h-5 mr-2" />
                  </Button>
                </Link>
                <Link to={`/store/${slug}/products`} className="text-[var(--theme-primary)] font-semibold text-sm hover:underline flex items-center gap-1">
                  عرض جميع المنتجات
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>

              {/* Trust Stats */}
              <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
                {trustStats.map((stat, i) => (
                  <div key={i}>
                    <EditableContent
                       id={stat.id}
                       type="text"
                       value={stat.num}
                       editMode={editMode}
                       onSave={onSave}
                       label="الرقم"
                    >
                      <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{stat.num}</p>
                    </EditableContent>
                    
                    <EditableContent
                       id={stat.idLabel}
                       type="text"
                       value={stat.label}
                       editMode={editMode}
                       onSave={onSave}
                       label="النص"
                    >
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</p>
                    </EditableContent>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Frame */}
            <div className="w-full lg:w-[45%] shrink-0 relative">
              {/* Glow effect */}
              <div className="absolute -inset-6 bg-[var(--theme-primary)]/15 rounded-[3rem] blur-2xl -z-10" />

              <EditableContent
                id="cover_image"
                type="image"
                value={store.cover_image}
                editMode={editMode}
                onSave={onSave}
                label="صورة الغلاف"
              >
                {store.cover_image ? (
                  <div className="relative aspect-[4/3] w-full rounded-[2rem] overflow-hidden shadow-2xl group">
                    {/* Color overlay for brand effect */}
                    <div className="absolute inset-0 bg-gradient-to-bl from-[var(--theme-primary)]/30 via-transparent to-[var(--theme-secondary)]/20 z-10 mix-blend-multiply" />
                    <img
                      src={store.cover_image}
                      alt={store.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {/* Bottom fade */}
                    <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent z-20" />
                    {/* Store badge on image */}
                    <div className="absolute bottom-5 right-5 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
                      {store.logo ? (
                        <img src={store.logo} alt={store.name} className="w-10 h-10 rounded-xl object-cover" />
                      ) : (
                        <div className="w-10 h-10 bg-[var(--theme-primary)] rounded-xl flex items-center justify-center text-white font-bold">
                          {store.name?.[0]}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white text-sm">{store.name}</p>
                        <p className="text-[10px] text-gray-500">متجر رسمي</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-[4/3] w-full rounded-[2rem] bg-gradient-to-br from-[var(--theme-primary)]/15 via-[var(--theme-primary)]/5 to-[var(--theme-secondary)]/15 flex items-center justify-center shadow-xl">
                    <div className="text-center">
                      <div className="w-28 h-28 bg-white dark:bg-gray-900 rounded-[2rem] flex items-center justify-center shadow-lg mx-auto mb-4">
                        <ShoppingBag className="w-14 h-14 text-[var(--theme-primary)]" />
                      </div>
                      <p className="text-[var(--theme-primary)] font-bold text-lg">{store.name}</p>
                      <p className="text-gray-400 text-sm mt-1">أضف صورة غلاف لتجميل متجرك</p>
                    </div>
                  </div>
                )}
              </EditableContent>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="container mx-auto px-4">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`shrink-0 rounded-full px-6 py-2 text-sm font-bold transition-all ${selectedCategory === null
                ? 'bg-[var(--theme-primary)] text-white shadow-md'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)]'
              }`}
          >
            الكل
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 rounded-full px-6 py-2 text-sm font-bold transition-all ${selectedCategory === cat.id
                  ? 'bg-[var(--theme-primary)] text-white shadow-md'
                  : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)]'
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products (if any) */}
      {featuredProducts.length > 0 && (
        <section className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">منتجات مميزة</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} slug={slug!} onAddToCart={addToCart} />
            ))}
          </div>
        </section>
      )}

      {/* Latest Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--theme-secondary)]/10 rounded-lg">
              <Zap className="w-5 h-5 text-[var(--theme-secondary)]" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {selectedCategory ? categories.find(c => c.id === selectedCategory)?.name || 'منتجات' : 'أحدث المنتجات'}
            </h2>
          </div>
          <Link to={`/store/${slug}/products`} className="text-[var(--theme-primary)] font-medium hover:underline flex items-center gap-1 group">
            عرض الكل
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        {displayedProducts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">لا توجد منتجات في هذا التصنيف حالياً</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} slug={slug!} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, i) => (
              <div key={i} className="text-center group bg-white dark:bg-gray-950 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-gray-100 dark:hover:border-gray-800">
                <div className="w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-10 h-10 text-[var(--theme-primary)]" />
                </div>
                
                <EditableContent
                  id={feature.idTitle}
                  type="text"
                  value={feature.title}
                  editMode={editMode}
                  onSave={onSave}
                  label="عنوان الميزة"
                >
                  <h3 className="font-bold text-xl mb-4 text-gray-900 dark:text-white">{feature.title}</h3>
                </EditableContent>

                <EditableContent
                  id={feature.idDesc}
                  type="textarea"
                  value={feature.desc}
                  editMode={editMode}
                  onSave={onSave}
                  label="وصف الميزة"
                >
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </EditableContent>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product, slug, onAddToCart }: { product: any, slug: string, onAddToCart: any }) {
  let mainImage = product.image;
  if (!mainImage && product.images) {
    try {
      const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
      if (Array.isArray(images) && images.length > 0) mainImage = images[0];
    } catch (e) { }
  }

  return (
    <Card className="group border-none shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 rounded-[1.5rem] overflow-hidden bg-white dark:bg-gray-950 relative">
      <Link to={`/store/${slug}/product/${product.id}`}>
        <div className="aspect-square relative overflow-hidden bg-gray-50 dark:bg-gray-900">
          {mainImage ? (
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-stretch group-hover:scale-110 transition-transform duration-500"
            />
          ) : (

            <div className="w-full h-full flex items-center justify-center text-gray-200">
              <ShoppingBag className="w-10 h-10" />
            </div>
          )}
          {product.featured && (
            <Badge className="absolute top-4 right-4 bg-yellow-500 text-white border-none">
              مميز
            </Badge>
          )}
        </div>
      </Link>
      <CardContent className="p-5">
        <p className="text-xs text-[var(--theme-primary)] font-medium mb-1 uppercase tracking-wider">
          {product.category?.name || 'تصنيف عام'}
        </p>
        <Link to={`/store/${slug}/product/${product.id}`} className="hover:text-[var(--theme-primary)] transition-colors">
          <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 mb-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed h-10">
          {product.description || 'لا يوجد وصف متاح'}
        </p>
      </CardContent>
      <CardFooter className="p-5 pt-0 flex items-center justify-between">
        <div>
          <p className="text-2xl font-extrabold text-gray-900 dark:text-white">
            {product.price} <span className="text-sm font-bold text-[var(--theme-primary)] ml-1">SAR</span>
          </p>
        </div>
        <Button
          onClick={() => {
            onAddToCart(product);
            toast.success(`تمت إضافة ${product.name} للسلة`);
          }}
          size="icon"
          className="rounded-xl w-12 h-12 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/90 shadow-md transition-all group-hover:scale-110 group-active:scale-95"
        >
          <ShoppingCart className="w-5 h-5 text-white" />
        </Button>
      </CardFooter>
    </Card>
  );
}
