import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ChevronRight,
  CreditCard,
  Gift,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useStore } from '@/contexts/StoreContext';
import { toast } from 'sonner';

export default function StoreCartPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useStore();

  const shippingFee = 0;
  const taxAmount = cart.reduce((sum, item) => sum + ((item.tax || 0) * item.quantity), 0);
  const feesAmount = cart.reduce((sum, item) => sum + ((item.fees || 0) * item.quantity), 0);
  const totalAmount = cartTotal + taxAmount + feesAmount + (cart.length > 0 ? shippingFee : 0);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center" dir="rtl">
        <div className="w-24 h-24 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">سلة المشتريات فارغة</h2>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">لم تضف أي منتجات إلى سلتك بعد. تصفح منتجاتنا المميزة الآن وابدأ التسوق.</p>
        <Link to={`/store/${slug}/products`}>
          <Button className="h-12 px-8 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] rounded-xl font-bold">ابدأ التسوق الآن</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)]">الرئيسية</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <span className="text-gray-900 dark:text-white font-medium">سلة المشتريات</span>
      </nav>

      <h1 className="text-3xl font-extrabold mb-10">سلة المشتريات ({cartCount})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-6 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 shadow-sm rounded-3xl group relative transition-all hover:shadow-lg">
              <Link to={`/store/${slug}/product/${item.id}`} className="w-32 h-32 shrink-0 bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-stretch group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                )}
              </Link>

              <div className="flex-1 flex flex-col pt-2">
                <Link to={`/store/${slug}/product/${item.id}`}>
                  <h3 className="font-bold text-lg hover:text-[var(--theme-primary)] transition-colors mb-2">{item.name}</h3>
                </Link>
                <p className="text-[var(--theme-primary)] font-extrabold text-lg mb-4">{item.price} <span className="text-xs font-bold text-[var(--theme-primary)]/70">SAR</span></p>

                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1 gap-1 border dark:border-gray-700">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:bg-white dark:hover:bg-gray-700 rounded-lg"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:bg-white dark:hover:bg-gray-700 rounded-lg"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg gap-2"
                    onClick={() => {
                      removeFromCart(item.id);
                      toast.error(`تم حذف ${item.name} من السلة`);
                    }}
                  >
                    <Trash2 className="w-4 h-4 ml-1" />
                    حذف
                  </Button>
                </div>
              </div>
            </div>
          ))}

          <Link to={`/store/${slug}/products`} className="flex items-center gap-2 text-[var(--theme-primary)] font-medium hover:underline pt-4 group">
            مواصلة التسوق
            <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 sticky top-24 shadow-sm">
            <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm text-gray-500">
                <span>المجموع الفرعي</span>
                <span className="font-bold text-gray-900 dark:text-white">{cartTotal.toFixed(2)} SAR</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>رسوم التوصيل</span>
                <span className="font-bold text-gray-900 dark:text-white">{shippingFee.toFixed(2)} SAR</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>الضريبة</span>
                <span className="font-bold text-gray-900 dark:text-white">{taxAmount.toFixed(2)} SAR</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>رسوم إضافية</span>
                <span className="font-bold text-gray-900 dark:text-white">{feesAmount.toFixed(2)} SAR</span>
              </div>
              <Separator className="dark:bg-gray-800" />
              <div className="flex justify-between text-lg font-extrabold text-[var(--theme-primary)]">
                <span>الإجمالي</span>
                <span>{totalAmount.toFixed(2)} SAR</span>
              </div>
            </div>


            <Button
              className="w-full h-14 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] text-white font-bold text-lg rounded-2xl shadow-xl shadow-blue-500/20 mb-4"
              onClick={() => navigate(`/store/${slug}/checkout`)}
            >
              <CreditCard className="w-5 h-5 ml-2" />
              إتمام الشراء
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <Info className="w-3 h-3" />
              الدفع عند الاستلام متاح حالياً
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
