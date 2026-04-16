import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, MessageCircle, ChevronRight, Send } from 'lucide-react';
import { StoreContext } from '@/contexts/StoreContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

import { EditableContent } from '@/components/shared/EditableContent';

interface StoreContactPageProps {
  store?: any;
  editMode?: boolean;
  onSave?: (id: string, newValue: string) => void;
}

export default function StoreContactPage({ store: propStore, editMode = false, onSave = () => {} }: StoreContactPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const context = React.useContext(StoreContext);
  const store = propStore || context?.store;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('تم إرسال رسالتك بنجاح! سنقوم بالرد عليك في أقرب وقت.');
  };

  let settings: any = {};
  if (store?.settings) {
    try {
      settings = typeof store.settings === 'string' ? JSON.parse(store.settings) : store.settings;
    } catch (e) {}
  }

  const contactTitle = settings?.contactTitle || `تواصل مع ${store?.name}`;
  const contactSubtitle = settings?.contactSubtitle || 'يسعدنا مساعدتك في أي وقت. تواصل معنا عبر أي من القنوات التالية.';
  const workingHours = settings?.workingHours || 'السبت - الخميس: 9 صباحاً - 9 مساءً';

  const contactItems = [
    {
      id: 'phone',
      icon: Phone,
      label: 'رقم الجوال',
      value: store?.phone || 'غير متوفر',
      href: store?.phone ? `tel:${store.phone}` : null,
      color: 'bg-green-50 dark:bg-green-900/20 text-green-600',
    },
    {
      id: 'email',
      icon: Mail,
      label: 'البريد الإلكتروني',
      value: store?.email || 'غير متوفر',
      href: store?.email ? `mailto:${store.email}` : null,
      color: 'bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]',
    },
    {
      id: 'address',
      icon: MapPin,
      label: 'العنوان',
      value: store?.address ? `${store.address}${store.city ? '، ' + store.city : ''}` : 'غير متوفر',
      href: '#',
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600',
    },
    {
      id: 'workingHours',
      icon: Clock,
      label: 'ساعات العمل',
      value: workingHours,
      href: null,
      color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl" dir="rtl">
      {/* Breadcrumb */}
      {!editMode && (
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-10">
          <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)] transition-colors">الرئيسية</Link>
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-gray-900 dark:text-white font-medium">تواصل معنا</span>
        </nav>
      )}

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full py-2 px-5 mb-6 text-sm font-bold">
          <MessageCircle className="w-4 h-4" />
          نحن هنا لمساعدتك
        </div>
        
        <EditableContent
          id="contactTitle"
          type="text"
          value={contactTitle}
          editMode={editMode}
          onSave={onSave}
          label="عنوان الصفحة"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
            {contactTitle}
          </h1>
        </EditableContent>

        <EditableContent
          id="contactSubtitle"
          type="textarea"
          value={contactSubtitle}
          editMode={editMode}
          onSave={onSave}
          label="وصف الصفحة"
        >
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {contactSubtitle}
          </p>
        </EditableContent>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Contact Cards */}
        <div className="lg:col-span-2 space-y-4">
          {contactItems.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-950 rounded-[1.5rem] p-6 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-5"
            >
              <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">{item.label}</p>
                <EditableContent
                  id={item.id}
                  type="text"
                  value={item.value}
                  editMode={editMode}
                  onSave={onSave}
                  label={item.label}
                >
                  {item.href ? (
                    <a href={item.href} className="font-bold text-gray-900 dark:text-white hover:text-[var(--theme-primary)] transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-bold text-gray-900 dark:text-white">{item.value}</p>
                  )}
                </EditableContent>
              </div>
            </div>
          ))}

          {/* Store logo card */}
          <div className="bg-[var(--theme-primary)]/5 dark:bg-[var(--theme-primary)]/10 rounded-[1.5rem] p-6 flex items-center gap-4">
            <EditableContent
              id="logo"
              type="image"
              value={store?.logo}
              editMode={editMode}
              onSave={onSave}
              label="شعار المتجر"
            >
              <div className="flex items-center gap-4">
                {store?.logo ? (
                  <img src={store.logo} alt={store.name} className="w-14 h-14 rounded-xl object-cover shadow-sm" />
                ) : (
                  <div className="w-14 h-14 bg-[var(--theme-primary)] rounded-xl flex items-center justify-center text-white font-bold">
                    {store?.name?.[0]}
                  </div>
                )}
                <div>
                  <p className="font-extrabold text-gray-900 dark:text-white">{store?.name}</p>
                  <p className="text-sm text-[var(--theme-primary)] font-medium">متجر رسمي موثوق</p>
                </div>
              </div>
            </EditableContent>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-950 rounded-[2rem] p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">أرسل رسالة</h2>
            <p className="text-gray-500 text-sm mb-8">سنرد عليك في أقرب وقت ممكن</p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">الاسم الكامل</Label>
                  <Input id="contact-name" placeholder="اسمك هنا" className="h-12 rounded-xl bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">البريد الإلكتروني</Label>
                  <Input id="contact-email" type="email" placeholder="example@mail.com" dir="ltr" className="h-12 rounded-xl bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-subject">الموضوع</Label>
                <Input id="contact-subject" placeholder="بخصوص..." className="h-12 rounded-xl bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">رسالتك</Label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="اكتب رسالتك هنا..."
                  className="w-full rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)]/30 transition-all"
                />
              </div>
              <Button
                type="submit"
                className="w-full h-13 bg-[var(--theme-primary)] hover:opacity-90 text-white font-bold rounded-xl shadow-md transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 ml-2" />
                إرسال الرسالة
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
