import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Package,
  ImageIcon,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { productsApi, categoriesApi } from '@/services/api';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

interface Product {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  sku?: string;
  category_id?: string;
  category: string;
  description?: string;
  images: string[];
  status: string;
  tax?: number;
  fees?: number;
}

const getStatusBadge = (status: string) => {
  const styles: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    draft: 'bg-gray-100 text-gray-800',
    archived: 'bg-red-100 text-red-800',
  };
  const labels: Record<string, string> = {
    active: 'نشط',
    draft: 'مسودة',
    archived: 'مؤرشف',
  };
  return (
    <Badge className={styles[status] || 'bg-gray-100'}>
      {labels[status] || status}
    </Badge>
  );
};

export default function ProductsPage() {
  const { adminUser: user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, pages: 1 });
  const [activeTab, setActiveTab] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    compare_price: '',
    quantity: '',
    tax: '',
    fees: '',
    category_id: '',
    status: 'active',
    images: [] as string[],
  });

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setIsUploading(true);
    try {
      const uploadPromises = files.map(async (file) => {
        if (file.size > 2 * 1024 * 1024) {
          toast.error(`حجم الصورة ${file.name} يتجاوز 2 ميجابايت`);
          return null;
        }
        const res: any = await productsApi.uploadImage(file);
        return res.success ? res.url : null;
      });

      const uploadedUrls = (await Promise.all(uploadPromises)).filter(url => url !== null);

      if (uploadedUrls.length > 0) {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, ...uploadedUrls]
        }));
        toast.success(`تم رفع ${uploadedUrls.length} صورة بنجاح`);
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء رفع الصور');
    } finally {
      setIsUploading(false);
      e.target.value = ''; // Reset input
    }
  };

  const handleUrlAdd = () => {
    if (!imageUrlInput.trim()) return;

    // Simple basic validation
    if (!imageUrlInput.startsWith('http')) {
      toast.error('يرجى إدخال رابط صحيح يبدأ بـ http');
      return;
    }

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, imageUrlInput.trim()]
    }));
    setImageUrlInput('');
    toast.success('تمت إضافة الرابط بنجاح');
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [searchQuery, pagination.page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const storeId = user?.store?.id;
      const data = await productsApi.getAll({
        page: pagination.page,
        limit: pagination.limit,
        search: searchQuery || undefined,
        store_id: storeId
      });

      if (data.success && Array.isArray(data.data)) {
        setProducts(data.data.map((p: any) => ({
          id: String(p.id),
          name: p.name,
          description: p.description,
          price: p.price,
          compareAtPrice: p.compare_price,
          quantity: p.stock_quantity ?? p.quantity ?? 0,
          status: p.status,
          category_id: String(p.category_id || ''),
          category: p.category?.name || 'عام',
          images: JSON.parse(typeof p.images === 'string' ? p.images : '[]'),
          tax: p.tax,
          fees: p.fees,
        })));

        if (data.pagination) {
          setPagination(data.pagination);
        }
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await categoriesApi.getAll(user?.store?.id);
      setCategories(data.data || []);

    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      compare_price: '',
      quantity: '',
      tax: '',
      fees: '',
      category_id: '',
      status: 'active',
      images: [],
    });
    setEditingProduct(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        compare_price: formData.compare_price ? Number(formData.compare_price) : null,
        tax: formData.tax ? Number(formData.tax) : 0,
        fees: formData.fees ? Number(formData.fees) : 0,
        quantity: Number(formData.quantity),
        store_id: user?.store?.id,
        images: JSON.stringify(formData.images),
      };


      if (editingProduct) {
        await productsApi.update(editingProduct.id, payload);
        toast.success('تم تحديث المنتج بنجاح');
      } else {
        const d = await productsApi.create(payload);


        toast.success('تمت إضافة المنتج بنجاح');
      }

      setIsDialogOpen(false);
      fetchProducts();
      resetForm();
    } catch (error: any) {
      console.error('Validation errors:', error.response?.data?.errors);
      toast.error(error.response?.data?.message || 'فشل حفظ المنتج');
    } finally {
      setIsAdding(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: String(product.price),
      compare_price: product.compareAtPrice ? String(product.compareAtPrice) : '',
      quantity: String(product.quantity),
      tax: product.tax ? String(product.tax) : '',
      fees: product.fees ? String(product.fees) : '',
      category_id: product.category_id || '',
      status: product.status,
      images: product.images || [],
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      try {
        await productsApi.delete(id);
        toast.success('تم حذف المنتج بنجاح');
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        toast.error('فشل حذف المنتج');
      }
    }
  };

  const filteredProducts = activeTab === 'out_of_stock'
    ? products.filter(p => p.quantity <= 0)
    : products;

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length && filteredProducts.length > 0) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id)
        ? prev.filter(p => p !== id)
        : [...prev, id]
    );
  };

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">المنتجات</h1>
          <p className="text-gray-500 dark:text-gray-400">إدارة منتجات متجرك</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
              <Plus className="w-4 h-4" />
              إضافة منتج
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-6 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>اسم المنتج</Label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="مثال: آيفون 15 برو"
                  />
                </div>
                <div className="space-y-2">
                  <Label>الفئة</Label>
                  <Select
                    value={formData.category_id}
                    onValueChange={(v) => setFormData({ ...formData, category_id: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الفئة" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={String(cat.id)}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>وصف المنتج</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="اكتب وصفاً تفصيلياً للمنتج..."
                  className="h-32"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>السعر الأساسي</Label>
                  <Input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label>السعر قبل الخصم</Label>
                  <Input
                    type="number"
                    value={formData.compare_price}
                    onChange={(e) => setFormData({ ...formData, compare_price: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label>الكمية المتوفرة</Label>
                  <Input
                    type="number"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الضريبة (بالمبلغ)</Label>
                  <Input
                    type="number"
                    value={formData.tax}
                    onChange={(e) => setFormData({ ...formData, tax: e.target.value })}
                    placeholder="مثال: 15"
                  />
                </div>
                <div className="space-y-2">
                  <Label>رسوم إضافية</Label>
                  <Input
                    type="number"
                    value={formData.fees}
                    onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
                    placeholder="مثال: 10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الحالة</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(v) => setFormData({ ...formData, status: v })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">نشط</SelectItem>
                      <SelectItem value="draft">مسودة</SelectItem>
                      <SelectItem value="archived">مؤرشف</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label>صور المنتج</Label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-gray-500">رفع من الجهاز (تعدد)</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      disabled={isUploading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-gray-500">إضافة عبر رابط</Label>
                    <div className="flex gap-2">
                      <Input
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        placeholder="https://example.com/image.jpg"
                      />
                      <Button type="button" variant="outline" onClick={handleUrlAdd}>
                        إضافة
                      </Button>
                    </div>
                  </div>
                </div>

                {isUploading && (
                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    جاري رفع وإضافة الصور...
                  </p>
                )}

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {formData.images.map((img, index) => (
                    <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {formData.images.length === 0 && !isUploading && (
                    <div className="col-span-full py-8 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400">
                      <ImageIcon className="w-8 h-8 mb-2" />
                      <p className="text-xs">لم يتم اختيار أي صور بعد</p>
                    </div>
                  )}
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="submit"
                  disabled={isAdding}
                  className="bg-[#0d9488] hover:bg-[#0f766e] w-full sm:w-auto"
                >
                  {isAdding ? <Loader2 className="w-4 h-4 animate-spin ml-2" /> : <Plus className="w-4 h-4 ml-2" />}
                  {editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full" dir="rtl">
        <TabsList className="mb-4">
          <TabsTrigger value="all">كل المنتجات</TabsTrigger>
          <TabsTrigger value="out_of_stock" className="data-[state=active]:text-red-500">نفد المخزون</TabsTrigger>
        </TabsList>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="البحث في المنتجات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
              </div>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                تصفية
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="p-4 w-12">
                      <Checkbox
                        checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                        onCheckedChange={toggleSelectAll}
                      />
                    </th>
                    <th className="p-4 text-right font-medium">المنتج</th>
                    <th className="p-4 text-right font-medium">السعر</th>
                    <th className="p-4 text-right font-medium">المخزون</th>
                    <th className="p-4 text-right font-medium">الحالة</th>
                    <th className="p-4 text-right font-medium">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    >
                      <td className="p-4">
                        <Checkbox
                          checked={selectedProducts.includes(product.id)}
                          onCheckedChange={() => toggleSelect(product.id)}
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                            {product.images[0] ? (
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <ImageIcon className="w-6 h-6 text-gray-400" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {product.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div>
                          <p className="font-medium">{product.price} ريال</p>
                          {product.compareAtPrice && (
                            <p className="text-sm text-gray-400 line-through">
                              {product.compareAtPrice} ريال
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4 text-gray-400" />
                          <span className={product.quantity < 10 ? 'text-red-500' : ''}>
                            {product.quantity}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        {getStatusBadge(product.status)}
                      </td>
                      <td className="p-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <Dialog>
                              <DialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => {
                                  e.preventDefault();
                                  setViewProduct(product);
                                }}>
                                  <Eye className="w-4 h-4 ml-2" />
                                  عرض
                                </DropdownMenuItem>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>{product.name}</DialogTitle>
                                </DialogHeader>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="h-64 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                                    {product.images[0] ? (
                                      <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <ImageIcon className="w-12 h-12 text-gray-300" />
                                    )}
                                  </div>
                                  <div className="space-y-4">
                                    <div>
                                      <p className="text-sm text-gray-500">السعر</p>
                                      <p className="text-xl font-bold">{product.price} ريال</p>
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-500">المخزون</p>
                                      <p className="font-medium">{product.quantity} وحدة</p>
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-500">الحالة</p>
                                      {getStatusBadge(product.status)}
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-500">الفئة</p>
                                      <p className="font-medium">{product.category}</p>
                                    </div>
                                    {product.description && (
                                      <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                                        <p className="text-sm text-gray-500 mb-1">الوصف</p>
                                        <p className="text-sm whitespace-pre-wrap">{product.description}</p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <DropdownMenuItem onSelect={() => handleEdit(product)}>
                              <Edit className="w-4 h-4 ml-2" />
                              تعديل
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onSelect={() => handleDelete(product.id)}
                            >
                              <Trash2 className="w-4 h-4 ml-2" />
                              حذف
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-500">
                        {activeTab === 'out_of_stock' ? 'لا توجد منتجات نفدت كميتها' : 'لم يتم العثور على منتجات'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </Tabs>
      {loading && products.length > 0 && (
        <div className="flex justify-center py-4">
          <Loader2 className="w-6 h-6 animate-spin text-[#0d9488]" />
        </div>
      )}
    </div>
  );
}
