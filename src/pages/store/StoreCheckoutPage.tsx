import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShoppingBag,
  MapPin,
  Phone,
  User,
  CreditCard,
  ChevronRight,
  Loader2,
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useStore } from '@/contexts/StoreContext';
import { useAuth } from '@/contexts/AuthContext';
import { publicStoreApi } from '@/services/api';
import { toast } from 'sonner';

export default function StoreCheckoutPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { cart, cartTotal, cartCount, clearCart } = useStore();
  const { customerUser, isCustomerAuthenticated } = useAuth();

  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState<any>(null);

  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  const [address, setAddress] = useState({
    name: customerUser?.name || '',
    phone: customerUser?.phone || '',
    address: '',
    city: '',
    notes: '',
  });

  const shippingFee = 0;
  const taxAmount = cart.reduce((sum, item) => sum + ((item.tax || 0) * item.quantity), 0);
  const feesAmount = cart.reduce((sum, item) => sum + ((item.fees || 0) * item.quantity), 0);
  
  // Total calculation with discount
  const subtotal = cartTotal;
  const totalAmountBeforeDiscount = subtotal + taxAmount + feesAmount + shippingFee;
  const totalAmount = Math.max(0, totalAmountBeforeDiscount - discountAmount);

  useEffect(() => {
    if (cart.length === 0 && !orderComplete) {
      navigate(`/store/${slug}/products`);
    }
  }, [cart, orderComplete]);

  useEffect(() => {
    if (customerUser) {
      setAddress(prev => ({
        ...prev,
        name: prev.name || customerUser.name || '',
        phone: prev.phone || customerUser.phone || '',
      }));
    }
  }, [customerUser]);

  // Enforcement: Redirect to auth if not logged in as customer
  useEffect(() => {
    if (!isCustomerAuthenticated && !loading && !orderComplete) {
      toast.error('يرجى تسجيل الدخول كعميل لإتمام الطلب');
      navigate(`/store/${slug}/auth?redirect=checkout`);
    }
  }, [isCustomerAuthenticated, slug, navigate]);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    
    setValidatingCoupon(true);
    try {
      const res = await publicStoreApi.validateCoupon(slug!, couponCode, subtotal);
      if (res.success) {
        setAppliedCoupon(res.data.coupon);
        setDiscountAmount(Number(res.data.discount_amount || 0));
        toast.success(`تم تطبيق الكوبون بنجاح! خصم بقيمة ${res.data.discount_amount} SAR`);
      }
    } catch (error: any) {
      setAppliedCoupon(null);
      setDiscountAmount(0);
      toast.error(error.message || 'كوبون غير صالح أو منتهي الصلاحية');
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    setCouponCode('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isCustomerAuthenticated) {
      toast.error('يرجى تسجيل الدخول بحساب عميل لإتمام الطلب');
      navigate(`/store/${slug}/auth?redirect=checkout`);
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          product_id: item.id,
          quantity: item.quantity
        })),
        shipping_address: {
          name: address.name,
          phone: address.phone,
          address: address.address,
          city: address.city,
        },
        customer_notes: address.notes,
        coupon_code: appliedCoupon ? appliedCoupon.code : undefined,
      };

      const res = await publicStoreApi.createOrder(slug!, orderData);
      if (res.success) {
        setOrderComplete(res.data);
        clearCart();
        toast.success('تم إنشاء الطلب بنجاح');
      }
    } catch (error: any) {
      toast.error(error.message || 'فشل إنشاء الطلب');
    } finally {
      setLoading(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-20 text-center" dir="rtl">
        <div className="w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">طلبك قيد المعالجة!</h2>
        <p className="text-gray-500 mb-4 max-w-sm mx-auto">شكراً لك لتسوقك معنا. رقم طلبك هو <span className="font-bold text-gray-900 dark:text-white">#{orderComplete.order_number}</span></p>
        <p className="text-sm text-gray-400 mb-8 max-w-sm mx-auto italic">سنقوم بالتواصل معك قريباً لتأكيد طلبك وتوصيله لك.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={`/store/${slug}/orders`}>
            <Button variant="outline" className="h-12 px-8 rounded-xl font-bold">تتبع طلباتي</Button>
          </Link>
          <Link to={`/store/${slug}`}>
            <Button className="h-12 px-8 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] rounded-xl font-bold">العودة للرئيسية</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)]">الرئيسية</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <Link to={`/store/${slug}/cart`} className="hover:text-[var(--theme-primary)]">سلة المشتريات</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <span className="text-gray-900 dark:text-white font-medium">إتمام الشراء</span>
      </nav>

      <h1 className="text-3xl font-extrabold mb-10">إتمام الشراء</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Shipping Info */}
        <div className="lg:col-span-2 space-y-8">
          <form onSubmit={handleSubmit} id="checkout-form" className="space-y-8">
            {/* Section: Contact */}
            <section className="bg-white dark:bg-gray-950 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[var(--theme-primary)]/10 dark:bg-blue-900/30 rounded-lg">
                  <User className="w-5 h-5 text-[var(--theme-primary)]" />
                </div>
                <h2 className="text-xl font-bold">معلومات التواصل</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">الاسم الكامل</Label>
                  <div className="relative">
                    <User className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      id="name"
                      placeholder="اسم المستلم"
                      className="pr-10 h-12 bg-gray-50/50 dark:bg-gray-800/50"
                      required
                      value={address.name}
                      onChange={e => setAddress({ ...address, name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">رقم الجوال</Label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      id="phone"
                      placeholder="05xxxxxxx"
                      className="pr-10 h-12 bg-gray-50/50 dark:bg-gray-800/50"
                      required
                      value={address.phone}
                      onChange={e => setAddress({ ...address, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Address */}
            <section className="bg-white dark:bg-gray-950 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-50 dark:bg-green-900/30 rounded-lg">
                  <MapPin className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-xl font-bold">عنوان التوصيل</h2>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="city">المدينة</Label>
                  <Input
                    id="city"
                    placeholder="ابحث عن مدينتك"
                    className="h-12 bg-gray-50/50 dark:bg-gray-800/50"
                    required
                    value={address.city}
                    onChange={e => setAddress({ ...address, city: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">العنوان بالتفصيل (اسم الشارع، الحي)</Label>
                  <Textarea
                    id="address"
                    placeholder="مثال: شارع العليا، حي المروج..."
                    className="min-h-[100px] bg-gray-50/50 dark:bg-gray-800/50 rounded-xl"
                    required
                    value={address.address}
                    onChange={e => setAddress({ ...address, address: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">ملاحظات إضافية (اختياري)</Label>
                  <Textarea
                    id="notes"
                    placeholder="أي تعليمات إضافية للتوصيل"
                    className="bg-gray-50/50 dark:bg-gray-800/50 rounded-xl"
                    value={address.notes}
                    onChange={e => setAddress({ ...address, notes: e.target.value })}
                  />
                </div>
              </div>
            </section>

            {/* Section: Payment Method */}
            <section className="bg-white dark:bg-gray-950 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                  <CreditCard className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-xl font-bold">طريقة الدفع</h2>
              </div>
              <div className="p-4 bg-[var(--theme-primary)]/10 dark:bg-blue-900/10 rounded-2xl border-2 border-blue-200 dark:border-blue-800 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-full flex items-center justify-center text-[var(--theme-primary)] shadow-sm">
                    <div className="w-3 h-3 bg-[var(--theme-primary)] rounded-full" />
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">الدفع عند الاستلام</p>
                    <p className="text-xs text-gray-500">ادفع عند استلام طلبك لباب منزلك</p>
                  </div>
                </div>
              </div>
            </section>
          </form>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800 sticky top-24 shadow-sm">
            <h2 className="text-xl font-bold mb-6">ملخص الطلب ({cartCount})</h2>

            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto no-scrollbar pr-1">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3">
                  <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 overflow-hidden shrink-0">
                    {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-stretch" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.quantity} × {item.price} SAR</p>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="dark:bg-gray-800 mb-6" />

            {/* Coupon Section */}
            <div className="space-y-3 mb-6">
              <Label className="text-sm font-bold">كوبون الخصم</Label>
              <div className="flex gap-2">
                <Input 
                  placeholder="أدخل كود الخصم" 
                  className="bg-white dark:bg-gray-800 rounded-xl"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value)}
                  disabled={!!appliedCoupon || validatingCoupon}
                />
                {appliedCoupon ? (
                  <Button 
                    variant="outline" 
                    className="border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-xl px-4"
                    onClick={handleRemoveCoupon}
                  >
                    إزالة
                  </Button>
                ) : (
                  <Button 
                    type="button"
                    className="bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 rounded-xl px-4"
                    onClick={handleApplyCoupon}
                    disabled={!couponCode || validatingCoupon}
                  >
                    {validatingCoupon ? <Loader2 className="w-4 h-4 animate-spin" /> : 'تطبيق'}
                  </Button>
                )}
              </div>
              {appliedCoupon && (
                <p className="text-xs text-green-600 font-medium animate-in fade-in slide-in-from-top-1">
                  تم تطبيق الخصم: {appliedCoupon.type === 'percentage' ? `${appliedCoupon.value}%` : `${appliedCoupon.value} SAR`}
                </p>
              )}
            </div>

            <Separator className="dark:bg-gray-800 mb-6" />

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm text-gray-500 italic">
                <span>المجموع الفرعي</span>
                <span className="font-bold text-gray-900 dark:text-white">{cartTotal.toFixed(2)} SAR</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 italic">
                <span>رسوم التوصيل</span>
                <span className="font-bold text-gray-900 dark:text-white">{shippingFee.toFixed(2)} SAR</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 italic">
                <span>الضريبة</span>
                <span className="font-bold text-gray-900 dark:text-white">{taxAmount.toFixed(2)} SAR</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 italic">
                <span>رسوم إضافية</span>
                <span className="font-bold text-gray-900 dark:text-white">{feesAmount.toFixed(2)} SAR</span>
              </div>
              
              {appliedCoupon && (
                <div className="flex justify-between text-sm text-green-600 italic">
                  <span>الخصم ({appliedCoupon.code})</span>
                  <span className="font-bold">- {discountAmount.toFixed(2)} SAR</span>
                </div>
              )}

              <Separator className="dark:bg-gray-800" />
              <div className="flex justify-between text-xl font-extrabold text-[var(--theme-primary)]">
                <span>الإجمالي</span>
                <span>{totalAmount.toFixed(2)} SAR</span>
              </div>
            </div>

            <Button
              form="checkout-form"
              type="submit"
              className="w-full h-14 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] text-white font-bold text-lg rounded-2xl shadow-xl shadow-blue-500/20 mb-4 gap-3 group"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  تأكيد الطلب
                  <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <Lock className="w-3 h-3" />
              بياناتك محمية ومشفرة بالكامل
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
