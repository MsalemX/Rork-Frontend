import { useState, useEffect } from 'react';
import {
  Bell,
  Check,
  Trash2,
  AlertTriangle,
  Info,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import api from '@/services/api';

const getIcon = (type: string) => {
  const icons: Record<string, React.ElementType> = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertTriangle,
  };
  return icons[type] || Info;
};

const getIconColor = (type: string) => {
  const colors: Record<string, string> = {
    info: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
  };
  return colors[type] || 'bg-gray-500';
};

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data: any = await api.notifications.getAll();
      if (data && data.success) {
        setNotifications(data.data);
        setUnreadCount(data.unreadCount);
      }
    } catch (error) {
      toast.error('فشل في جلب الإشعارات');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: number) => {
    try {
      await api.notifications.markAsRead(id);
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, isRead: true } : n
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      toast.error('فشل في تحديث الإشعار');
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.notifications.markAllAsRead();
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
      toast.success('تم تحديد الكل كمقروء');
    } catch (error) {
      toast.error('فشل في تحديث الإشعارات');
    }
  };

  const deleteAll = async () => {
    if (!confirm('هل أنت متأكد من حذف جميع الإشعارات؟')) return;
    try {
      await api.notifications.deleteAll();
      setNotifications([]);
      setUnreadCount(0);
      toast.success('تم حذف جميع الإشعارات');
    } catch (error) {
      toast.error('فشل في حذف الإشعارات');
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !n.isRead;
    return n.type === activeTab;
  });

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الإشعارات</h1>
          <p className="text-gray-500 dark:text-gray-400">
            {unreadCount} إشعارات غير مقروءة
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={markAllAsRead} disabled={unreadCount === 0 || loading}>
            <Check className="w-4 h-4" />
            تحديد الكل كمقروء
          </Button>
          <Button variant="outline" className="gap-2 text-red-600" onClick={deleteAll} disabled={notifications.length === 0 || loading}>
            <Trash2 className="w-4 h-4" />
            حذف الكل
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5 lg:w-auto">
          <TabsTrigger value="all">
            الكل
            <Badge className="mr-2 bg-gray-100 text-gray-800">{notifications.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="unread">
            غير مقروء
            <Badge className="mr-2 bg-red-100 text-red-800">{unreadCount}</Badge>
          </TabsTrigger>
          <TabsTrigger value="info">معلومات</TabsTrigger>
          <TabsTrigger value="success">نجاح</TabsTrigger>
          <TabsTrigger value="warning">تحذير</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {loading ? (
                  <div className="p-12 text-center text-gray-500">جاري التحميل...</div>
                ) : filteredNotifications.length === 0 ? (
                  <div className="p-12 text-center text-gray-500">
                    <Bell className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>لا توجد إشعارات</p>
                  </div>
                ) : (
                  filteredNotifications.map((notification) => {
                    const Icon = getIcon(notification.type);
                    const color = getIconColor(notification.type);
                    
                    return (
                      <div 
                        key={notification.id} 
                        className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                          !notification.isRead ? 'bg-blue-50/50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-medium">{notification.title}</h3>
                                <p className="text-gray-500 mt-1">{notification.message}</p>
                              </div>
                              {!notification.isRead && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                              )}
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <span className="text-sm text-gray-400">
                                {new Date(notification.createdAt).toLocaleString('ar-SA')}
                              </span>
                              <div className="flex gap-2">
                                {notification.actionUrl && (
                                  <Button size="sm" variant="outline" onClick={() => window.location.href = notification.actionUrl}>
                                    {notification.actionText}
                                  </Button>
                                )}
                                {!notification.isRead && (
                                  <Button size="sm" variant="ghost" onClick={() => markAsRead(notification.id)}>
                                    <Check className="w-4 h-4" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
