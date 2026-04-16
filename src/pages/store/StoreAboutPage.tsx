import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ShoppingBag, Users, Award, CheckCircle2, Target, Sparkles } from 'lucide-react';
import { StoreContext } from '@/contexts/StoreContext';
import { Button } from '@/components/ui/button';
import { publicStoreApi } from '@/services/api';

import { EditableContent } from '@/components/shared/EditableContent';

interface StoreAboutPageProps {
  store?: any;
  editMode?: boolean;
  onSave?: (id: string, newValue: string) => void;
}

export default function StoreAboutPage({ store: propStore, editMode = false, onSave = () => {} }: StoreAboutPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const context = React.useContext(StoreContext);
  const store = propStore || context?.store;
  // Use counts directly from the store object (now provided by backend)
  const realProducts = store?.products_count || 0;
  const realOrders = store?.orders_count || 0;
  const realCustomers = store?.customers_count || 0;

  let settings: any = {};
  if (store?.settings) {
    try {
      settings = typeof store.settings === 'string' ? JSON.parse(store.settings) : store.settings;
    } catch (e) {}
  }

  const aboutTitle = settings?.aboutTitle || `عن ${store?.name}`;
  const aboutSubtitle = settings?.aboutSubtitle || store?.description || `مرحباً بك في ${store?.name}. نحن متجر إلكتروني متخصص نسعى دائماً لتقديم أفضل المنتجات وأرقى تجربة تسوق.`;
  const aboutStory = settings?.aboutStory || 'بدأنا رحلتنا بشغف حقيقي نحو تقديم الجودة والتميز لعملائنا الكرام. منذ يومنا الأول، كان هدفنا الأساسي هو بناء تجربة تسوق استثنائية تجمع بين سهولة الوصول وجودة المنتجات وخدمة عملاء لا مثيل لها.';
  const aboutMission = settings?.aboutMission || 'مهمتنا تقديم منتجات عالية الجودة بأسعار عادلة مع ضمان رضا العملاء في كل خطوة.';
  const aboutVision = settings?.aboutVision || 'رؤيتنا أن نكون الوجهة الأولى والمفضلة للتسوق الإلكتروني في المنطقة.';

  // Priority: merchant-set value > real API count > nothing
  const stats = [
    {
      id: 'statCustomers',
      icon: Users,
      num: settings?.statCustomers || (realCustomers > 0 ? `${realCustomers}+` : '—'),
      label: 'عميل سعيد',
    },
    {
      id: 'statProducts',
      icon: ShoppingBag,
      num: settings?.statProducts || (realProducts > 0 ? `${realProducts}+` : '—'),
      label: 'منتج متنوع',
    },
    {
      id: 'statYears',
      icon: Award,
      num: settings?.statYears || '—',
      label: 'سنوات خبرة',
    },
    {
      id: 'statOrders',
      icon: CheckCircle2,
      num: settings?.statOrders || (realOrders > 0 ? `${realOrders}+` : '—'),
      label: 'طلب منجز',
    },
  ];


  return (
    <div dir="rtl">
      {/* Breadcrumb */}
      {!editMode && (
        <div className="container mx-auto px-4 py-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)] transition-colors">الرئيسية</Link>
            <ChevronRight className="w-4 h-4 rotate-180" />
            <span className="text-gray-900 dark:text-white font-medium">عن المتجر</span>
          </nav>
        </div>
      )}

      {/* Hero About Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--theme-primary)]/5 to-transparent dark:from-[var(--theme-primary)]/10 dark:to-transparent -z-10" />
        <div className="container mx-auto px-4 py-16 text-center">
          {/* Store logo */}
          <div className="mb-8 flex justify-center">
            <EditableContent
              id="logo"
              type="image"
              value={store?.logo}
              editMode={editMode}
              onSave={onSave}
              label="شعار المتجر"
            >
              {store?.logo ? (
                <img src={store.logo} alt={store.name} className="w-24 h-24 rounded-[2rem] object-cover shadow-xl" />
              ) : (
                <div className="w-24 h-24 bg-[var(--theme-primary)] rounded-[2rem] flex items-center justify-center text-white font-extrabold text-4xl shadow-xl">
                  {store?.name?.[0]}
                </div>
              )}
            </EditableContent>
          </div>

          <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-900 shadow-sm border border-[var(--theme-primary)]/20 text-[var(--theme-primary)] rounded-full py-2 px-5 mb-6 text-sm font-bold">
            <Sparkles className="w-4 h-4" />
            قصتنا معك
          </div>
          
          <EditableContent
            id="aboutTitle"
            type="text"
            value={aboutTitle}
            editMode={editMode}
            onSave={onSave}
            label="عنوان الصفحة"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
              {aboutTitle}
            </h1>
          </EditableContent>

          <EditableContent
            id="aboutSubtitle"
            type="textarea"
            value={aboutSubtitle}
            editMode={editMode}
            onSave={onSave}
            label="العنوان الفرعي"
          >
            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              {aboutSubtitle}
            </p>
          </EditableContent>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white dark:bg-gray-950 rounded-[2rem] p-8 text-center shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-[var(--theme-primary)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-[var(--theme-primary)]" />
              </div>
              <EditableContent
                id={stat.id}
                type="text"
                value={stat.num}
                editMode={editMode}
                onSave={onSave}
                label="الرقم"
              >
                <p className="text-4xl font-extrabold text-gray-900 dark:text-white mb-1">{stat.num}</p>
              </EditableContent>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story + Cover split */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Story text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full py-1.5 px-4 mb-6 text-sm font-bold">
              قصتنا
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">كيف بدأت رحلتنا</h2>
            <EditableContent
              id="aboutStory"
              type="textarea"
              value={aboutStory}
              editMode={editMode}
              onSave={onSave}
              label="قصة المتجر"
            >
              <p className="text-gray-600 dark:text-gray-400 leading-[2] text-base">
                {aboutStory}
              </p>
            </EditableContent>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-[var(--theme-primary)]/10 rounded-[3rem] blur-2xl -z-10" />
            <EditableContent
              id="cover_image"
              type="image"
              value={store?.cover_image}
              editMode={editMode}
              onSave={onSave}
              label="صورة الغلاف"
            >
              {store?.cover_image ? (
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                  <img src={store.cover_image} alt={store.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-[var(--theme-primary)]/20 to-[var(--theme-primary)]/5 flex items-center justify-center shadow-xl">
                  <div className="text-center text-[var(--theme-primary)]">
                    <ShoppingBag className="w-20 h-20 mx-auto mb-4 opacity-50" />
                    <p className="font-bold text-lg">{store?.name}</p>
                  </div>
                </div>
              )}
            </EditableContent>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-950 rounded-[2rem] p-10 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[var(--theme-primary)]/10 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-[var(--theme-primary)]" />
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4">مهمتنا</h3>
              <EditableContent
                id="aboutMission"
                type="textarea"
                value={aboutMission}
                editMode={editMode}
                onSave={onSave}
                label="مهمتنا"
              >
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{aboutMission}</p>
              </EditableContent>
            </div>
            <div className="bg-[var(--theme-primary)] rounded-[2rem] p-10 shadow-xl text-white">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold mb-4">رؤيتنا</h3>
              <EditableContent
                id="aboutVision"
                type="textarea"
                value={aboutVision}
                editMode={editMode}
                onSave={onSave}
                label="رؤيتنا"
              >
                <p className="text-white/80 leading-relaxed">{aboutVision}</p>
              </EditableContent>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">مستعد للتسوق؟</h2>
        <p className="text-gray-500 mb-8">استكشف مجموعتنا الرائعة من المنتجات المختارة بعناية فائقة</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to={`/store/${slug}/products`}>
            <Button size="lg" className="bg-[var(--theme-primary)] text-white hover:opacity-90 font-bold px-10 h-14 rounded-2xl shadow-lg hover:-translate-y-0.5 transition-all">
              تصفح المنتجات
              <ShoppingBag className="w-5 h-5 mr-2" />
            </Button>
          </Link>
          <Link to={`/store/${slug}/contact`}>
            <Button size="lg" variant="outline" className="px-10 h-14 rounded-2xl border-2 font-bold hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)] transition-all">
              تواصل معنا
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
