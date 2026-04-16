import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';
import { publicStoreApi } from '@/services/api';
import { toast } from 'sonner';

// Import Templates
import ClassicTemplate from './templates/ClassicTemplate';

export default function StoreLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const { store, addToCart } = useStore();
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchData();
    }
  }, [slug]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.all([
        publicStoreApi.getProducts(slug!),
        publicStoreApi.getCategories(slug!)
      ]);
      if (prodRes.success) setProducts(prodRes.data);
      if (catRes.success) setCategories(catRes.data);
    } catch (error) {
      console.error('Error fetching storefront data', error);
      toast.error('فشل تحميل المنتجات');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[var(--theme-primary)]" />
      </div>
    );
  }

  // Parse Settings
  let settings: any = {};
  if (store?.settings) {
    try {
      settings = typeof store.settings === 'string' ? JSON.parse(store.settings) : store.settings;
    } catch (e) { }
  }

  const templateProps = {
    store,
    slug: slug!,
    products,
    categories,
    addToCart,
    settings
  };

  return <ClassicTemplate {...templateProps} />;
}

