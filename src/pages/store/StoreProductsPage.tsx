import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  Filter,
  Loader2,
  ChevronRight,
  LayoutGrid,
  List,
  SortAsc,
  ShoppingCart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore } from '@/contexts/StoreContext';
import { publicStoreApi } from '@/services/api';
import { toast } from 'sonner';

export default function StoreProductsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { store, addToCart } = useStore();

  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categoryId = searchParams.get('category');
  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    fetchData();
  }, [slug, categoryId, searchQuery]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.all([
        publicStoreApi.getProducts(slug!, {
          category_id: categoryId || undefined,
          search: searchQuery || undefined
        }),
        publicStoreApi.getCategories(slug!)
      ]);
      if (prodRes.success) setProducts(prodRes.data);
      if (catRes.success) setCategories(catRes.data);
    } catch (error) {
      console.error('Error fetching products', error);
      toast.error('فشل تحميل المنتجات');
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (id: string | null) => {
    if (id) {
      searchParams.set('category', id);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get('search') as string;
    if (q) {
      searchParams.set('q', q);
    } else {
      searchParams.delete('q');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to={`/store/${slug}`} className="hover:text-[var(--theme-primary)]">الرئيسية</Link>
        <ChevronRight className="w-4 h-4 rotate-180" />
        <span className="text-gray-900 dark:text-white font-medium">كل المنتجات</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 space-y-8">
          {/* Search */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">بحث</h3>
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                name="search"
                placeholder="ابحث عن منتج..."
                defaultValue={searchQuery}
                className="pr-10 h-11 bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800"
              />
            </form>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">الأقسام</h3>
            <div className="space-y-2">
              <button
                onClick={() => handleCategoryChange(null)}
                className={`w-full text-right px-4 py-2 rounded-xl text-sm transition-all ${!categoryId ? 'bg-[var(--theme-primary)] text-white font-bold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
              >
                كل الأقسام
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(String(cat.id))}
                  className={`w-full text-right px-4 py-2 rounded-xl text-sm transition-all ${categoryId === String(cat.id) ? 'bg-[var(--theme-primary)] text-white font-bold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <h2 className="text-xl font-bold">
              {products.length} منتج
            </h2>

            <div className="flex items-center gap-4">
              <div className="flex items-center bg-gray-50 dark:bg-gray-800 p-1 rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-md"
                  onClick={() => setViewMode('grid')}
                >
                  <LayoutGrid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-8 w-8 rounded-md"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              <Select defaultValue="newest">
                <SelectTrigger className="w-[160px] h-10 border-gray-100 dark:border-gray-800">
                  <SelectValue placeholder="ترتيب حسب" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">الأحدث أولاً</SelectItem>
                  <SelectItem value="price-low">السعر: من الأقل</SelectItem>
                  <SelectItem value="price-high">السعر: من الأعلى</SelectItem>
                  <SelectItem value="popular">الأكثر شعبية</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Products Grid/List */}
          {loading ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="w-10 h-10 animate-spin text-[var(--theme-primary)]" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-bold">لم يتم العثور على أي منتجات</p>
              <Button variant="link" className="mt-2 text-[var(--theme-primary)]" onClick={() => handleCategoryChange(null)}>إعادة ضبط الفلاتر</Button>
            </div>
          ) : (
            <div className={viewMode === 'grid'
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              : "flex flex-col gap-6"
            }>
              {products.map(product => (
                <ProductItem
                  key={product.id}
                  product={product}
                  slug={slug!}
                  viewMode={viewMode}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductItem({ product, slug, viewMode, onAddToCart }: { product: any, slug: string, viewMode: 'grid' | 'list', onAddToCart: any }) {
  let mainImage = product.image;
  if (!mainImage && product.images) {
    try {
      const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
      if (Array.isArray(images) && images.length > 0) mainImage = images[0];
    } catch (e) { }
  }

  if (viewMode === 'list') {
    const outOfStock = (product.stock_quantity ?? 0) <= 0;
    return (
      <Card className="flex flex-col sm:flex-row border-none shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 rounded-[1.5rem] overflow-hidden bg-white dark:bg-gray-950">
        <Link to={`/store/${slug}/product/${product.id}`} className="w-full sm:w-64 h-64 shrink-0 bg-gray-50 dark:bg-gray-900 relative">
          {mainImage ? (
            <img src={mainImage} alt={product.name} className={`w-full h-full object-stretch transition-transform duration-500 hover:scale-110 ${outOfStock ? 'grayscale opacity-60' : ''}`} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-200">
              <ShoppingBag className="w-10 h-10" />
            </div>
          )}
          {outOfStock && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-black/60 text-white text-xs font-bold px-3 py-1 rounded-full">نفد المخزون</span>
            </div>
          )}
        </Link>
        <CardContent className="p-8 flex flex-col justify-center flex-1">
          <p className="text-xs text-[var(--theme-primary)] font-medium mb-1 uppercase">{product.category?.name}</p>
          <Link to={`/store/${slug}/product/${product.id}`}>
            <h3 className="font-bold text-lg mb-2 hover:text-[var(--theme-primary)] transition-colors">{product.name}</h3>
          </Link>
          <p className="text-gray-500 text-sm line-clamp-2 italic mb-4 max-w-lg">{product.description}</p>
          <div className="flex items-center gap-4">
            <span className="text-xl font-extrabold">{product.price} <span className="text-sm font-bold text-[var(--theme-primary)]">SAR</span></span>
            {outOfStock ? (
              <span className="text-xs text-red-500 font-bold">نفد المخزون</span>
            ) : (product.stock_quantity ?? 0) <= 5 ? (
              <span className="text-xs text-orange-500 font-bold">متبقي {product.stock_quantity} فقط</span>
            ) : null}
          </div>
        </CardContent>
        <div className="p-6 flex items-center justify-center border-t sm:border-t-0 sm:border-r border-gray-50 dark:border-gray-800">
          <Button
            className="rounded-xl h-14 px-8 gap-2 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/90 text-white font-bold shadow-md transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            disabled={outOfStock}
            onClick={() => {
              if (!outOfStock) {
                onAddToCart(product);
                toast.success(`تمت إضافة ${product.name} للسلة`);
              }
            }}
          >
            <ShoppingCart className="w-5 h-5 ml-2" />
            {outOfStock ? 'نفد المخزون' : 'أضف للسلة'}
          </Button>
        </div>
      </Card>
    );
  }

  const outOfStock = (product.stock_quantity ?? 0) <= 0;
  const lowStock = !outOfStock && (product.stock_quantity ?? 0) <= 5;

  return (
    <Card className="group border-none shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 rounded-[1.5rem] overflow-hidden bg-white dark:bg-gray-950 relative">
      <Link to={`/store/${slug}/product/${product.id}`}>
        <div className="aspect-square relative overflow-hidden bg-gray-50 dark:bg-gray-900">
          {mainImage ? (
            <img src={mainImage} alt={product.name} className={`w-full h-full object-stretch transition-transform duration-500 group-hover:scale-110 ${outOfStock ? 'grayscale opacity-60' : ''}`} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-200">
              <ShoppingBag className="w-8 h-8" />
            </div>
          )}
          {outOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <span className="bg-black/70 text-white text-xs font-bold px-3 py-1.5 rounded-full">نفد المخزون</span>
            </div>
          )}
          {lowStock && (
            <div className="absolute top-2 right-2">
              <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">متبقي {product.stock_quantity}</span>
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-5">
        <p className="text-[10px] text-[var(--theme-primary)] font-bold mb-1 uppercase tracking-tight">{product.category?.name || 'عام'}</p>
        <Link to={`/store/${slug}/product/${product.id}`}>
          <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 mb-2 group-hover:text-[var(--theme-primary)] transition-colors">{product.name}</h3>
        </Link>
        <p className="text-gray-500 text-xs italic line-clamp-2 leading-relaxed h-8">{product.description}</p>
      </CardContent>
      <CardFooter className="p-5 pt-0 flex items-center justify-between">
        <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{product.price} <span className="text-sm font-bold text-[var(--theme-primary)]">SAR</span></p>
        <Button
          size="icon"
          className="rounded-xl w-12 h-12 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/90 shadow-md transition-all group-hover:scale-110 group-active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          disabled={outOfStock}
          onClick={() => {
            if (!outOfStock) {
              onAddToCart(product);
              toast.success(`تمت إضافة ${product.name} للسلة`);
            }
          }}
        >
          <ShoppingCart className="w-5 h-5 text-white" />
        </Button>
      </CardFooter>
    </Card>
  );
}
