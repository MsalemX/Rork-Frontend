import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  ShoppingCart,
  ArrowRight,
  Loader2,
  ChevronRight,
  Star,
  ShieldCheck,
  Truck,
  RefreshCw,
  Plus,
  Minus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useStore } from '@/contexts/StoreContext';
import { publicStoreApi } from '@/services/api';
import { toast } from 'sonner';

export default function StoreProductDetailPage() {
  const { slug, productId } = useParams<{ slug: string, productId: string }>();
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    fetchProduct();
  }, [slug, productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await publicStoreApi.getProduct(slug!, productId!);
      if (res.success) {
        setProduct(res.data);

        // Handle images after loading
        const p = res.data;
        const imagesList = p.images ? (typeof p.images === 'string' ? JSON.parse(p.images) : p.images) : [];
        setActiveImage(p.image || (imagesList.length > 0 ? imagesList[0] : null));
      }
    } catch (error) {
      console.error('Error fetching product', error);
      toast.error('فشل تحميل بيانات المنتج');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    const stock = product.stock_quantity ?? 0;
    if (stock <= 0) {
      toast.error('هذا المنتج غير متوفر حالياً');
      return;
    }
    addToCart(product, quantity);
    toast.success(`تمت إضافة ${product.name} للسلة بنجاح`);
  };

  const handleBuyNow = () => {
    const stock = product.stock_quantity ?? 0;
    if (stock <= 0) {
      toast.error('هذا المنتج غير متوفر حالياً');
      return;
    }
    addToCart(product, quantity);
    navigate(`/store/${slug}/cart`);
  };

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[var(--theme-primary)]" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">المنتج غير موجود</h2>
        <Link to={`/store/${slug}/products`}>
          <Button variant="outline">العودة لجميع المنتجات</Button>
        </Link>
      </div>
    );
  }

  const imagesList = product.images ? (typeof product.images === 'string' ? JSON.parse(product.images) : product.images) : [];

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-10">
        <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)] transition-colors">الرئيسية</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <Link to={`/store/${slug}/products`} className="hover:text-[var(--theme-primary)] transition-colors">المنتجات</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <span className="text-gray-900 dark:text-white font-medium line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-50 dark:bg-gray-900 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            {activeImage ? (
              <img src={activeImage} alt={product.name} className="w-full h-full object-stretch transition-transform duration-700 hover:scale-110" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-200">
                <ShoppingBag className="w-24 h-24" />
              </div>
            )}
          </div>
          {/* Gallery */}
          {imagesList.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {imagesList.map((img: string, i: number) => (
                <div
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-2xl border-2 overflow-hidden cursor-pointer transition-all duration-300 ${activeImage === img ? 'border-[var(--theme-primary)] shadow-md translate-y-[-4px]' : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-200'}`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>


        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <Badge className="bg-[var(--theme-primary)]/20 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/20 border-none px-3 py-1 mb-4">
              {product.category?.name || 'تصنيف عام'}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 text-gray-300" />
              </div>
              <span className="text-sm text-gray-400"> (12 تقييم)</span>
            </div>
          </div>

          <div className="mb-8 p-8 bg-[var(--theme-primary)]/5 dark:bg-[var(--theme-primary)]/10 rounded-[2rem] shadow-sm">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-[var(--theme-primary)] drop-shadow-sm">{product.price}</span>
              <span className="text-xl font-bold text-[var(--theme-primary)]/70">SAR</span>
            </div>
            {/* Stock Badge */}
            <div className="mt-4">
              {(product.stock_quantity ?? 0) <= 0 ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  نفد المخزون
                </span>
              ) : (product.stock_quantity ?? 0) <= 5 ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700">
                  <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                  متبقي فقط {product.stock_quantity} قطعة!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  متوفر في المخزون
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-3 italic">السعر شامل ضريبة القيمة المضافة</p>
          </div>

          <div className="space-y-6 mb-10">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">الوصف</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed italic">
                {product.description || 'لم يتم إضافة وصف لهذا المنتج بعد. يتميز هذا المنتج بجودته العالية وتصميمه الرائع الذي يلبي تطلعاتكم.'}
              </p>
            </div>

            <Separator className="dark:bg-gray-800" />

            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-gray-900 dark:text-white">الكمية</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1 shrink-0 border dark:border-gray-700">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 rounded-lg hover:bg-white dark:hover:bg-gray-700"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={(product.stock_quantity ?? 0) <= 0}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 rounded-lg hover:bg-white dark:hover:bg-gray-700"
                    onClick={() => setQuantity(Math.min(quantity + 1, product.stock_quantity ?? 1))}
                    disabled={(product.stock_quantity ?? 0) <= 0 || quantity >= (product.stock_quantity ?? 0)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <Button
              size="lg"
              className="flex-1 h-14 rounded-2xl bg-[var(--theme-primary)] hover:opacity-90 transition-all hover:-translate-y-1 text-white font-bold text-lg shadow-xl gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              onClick={handleAddToCart}
              disabled={(product.stock_quantity ?? 0) <= 0}
            >
              <ShoppingCart className="w-5 h-5 ml-2" />
              {(product.stock_quantity ?? 0) <= 0 ? 'نفد المخزون' : 'أضف للسلة'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 h-14 rounded-2xl border-2 border-gray-200 dark:border-gray-800 font-bold text-lg hover:bg-gray-50 dark:hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleBuyNow}
              disabled={(product.stock_quantity ?? 0) <= 0}
            >
              شراء الآن
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-gray-500">ضمان الجودة</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 bg-[var(--theme-primary)]/10 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-[var(--theme-primary)]">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-gray-500">شحن سريع</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center text-purple-600">
                <RefreshCw className="w-5 h-5" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium text-gray-500">إرجاع خلال 7 أيام</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
