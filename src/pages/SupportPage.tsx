import { useState, useEffect } from 'react';
import {
  Headphones,
  Plus,
  Search,
  MessageCircle,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  Paperclip,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { supportApi } from '@/services/api';
import { toast } from 'sonner';

const getStatusBadge = (status: string) => {
  const styles: Record<string, string> = {
    open: 'bg-green-100 text-green-800',
    in_progress: 'bg-blue-100 text-blue-800',
    waiting: 'bg-yellow-100 text-yellow-800',
    resolved: 'bg-purple-100 text-purple-800',
    closed: 'bg-gray-100 text-gray-800',
  };
  const labels: Record<string, string> = {
    open: 'مفتوحة',
    in_progress: 'قيد المعالجة',
    waiting: 'في الانتظار',
    resolved: 'محلولة',
    closed: 'مغلقة',
  };
  return (
    <Badge className={styles[status] || 'bg-gray-100'}>
      {labels[status] || status}
    </Badge>
  );
};

const getPriorityBadge = (priority: string) => {
  const styles: Record<string, string> = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-blue-100 text-blue-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800',
  };
  const labels: Record<string, string> = {
    low: 'منخفض',
    medium: 'متوسط',
    high: 'عالي',
    urgent: 'عاجل',
  };
  return (
    <Badge className={styles[priority] || 'bg-gray-100'}>
      {labels[priority] || priority}
    </Badge>
  );
};

export default function SupportPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [tickets, setTickets] = useState<any[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  
  const [formData, setFormData] = useState({
    subject: '',
    category: 'general',
    priority: 'low',
    description: '',
  });

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setIsLoading(true);
      const res = await supportApi.getAll();
      if (res.success) {
        setTickets(res.data);
      }
    } catch (error) {
      toast.error('فشل في تحميل التذاكر');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectTicket = async (ticket: any) => {
    try {
      setSelectedTicket(ticket);
      const res = await supportApi.getById(ticket.id);
      if (res.success) {
        setSelectedTicket(res.data);
      }
    } catch (error) {
      toast.error('فشل في تحميل تفاصيل التذكرة');
    }
  };

  const handleSubmit = async () => {
    if (!formData.subject || !formData.description) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await supportApi.createTicket(formData);
      if (res.success) {
        toast.success(res.message || 'تم إرسال تذكرتك بنجاح لفريق الدعم');
        setIsCreateDialogOpen(false);
        setFormData({ subject: '', category: 'general', priority: 'low', description: '' });
        fetchTickets();
      } else {
        toast.error('فشل إرسال التذكرة');
      }
    } catch (error: any) {
      toast.error(error.message || 'حدث خطأ أثناء إرسال التذكرة');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReply = async () => {
    if (!replyText.trim() || !selectedTicket) return;

    try {
      setIsReplying(true);
      const res = await supportApi.reply(selectedTicket.id, replyText);
      if (res.success) {
        setReplyText('');
        // Refresh ticket details
        const refreshedRes = await supportApi.getById(selectedTicket.id);
        if (refreshedRes.success) {
          setSelectedTicket(refreshedRes.data);
        }
        fetchTickets(); // Refresh list as well (updated_at changed)
      }
    } catch (error) {
      toast.error('فشل في إرسال الرد');
    } finally {
      setIsReplying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الدعم الفني</h1>
          <p className="text-gray-500 dark:text-gray-400">
            تواصل مع فريق الدعم للمساعدة
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#0d9488] hover:bg-[#0f766e] gap-2">
              <Plus className="w-4 h-4" />
              تذكرة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>إنشاء تذكرة دعم</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>الموضوع</Label>
                <Input 
                  placeholder="موضوع التذكرة" 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>الفئة</Label>
                <select 
                  className="w-full border rounded-lg px-3 py-2 bg-white dark:bg-gray-800"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="general">استفسار عام</option>
                  <option value="technical">مشكلة تقنية</option>
                  <option value="billing">الفوترة</option>
                  <option value="feature">طلب ميزة</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>الأولوية</Label>
                <select 
                  className="w-full border rounded-lg px-3 py-2 bg-white dark:bg-gray-800"
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                >
                  <option value="low">منخفضة</option>
                  <option value="medium">متوسطة</option>
                  <option value="high">عالية</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>الوصف</Label>
                <Textarea 
                  placeholder="اشرح مشكلتك بالتفصيل" 
                  rows={4} 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
              <Button 
                className="w-full bg-[#0d9488] hover:bg-[#0f766e]"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 ml-2 animate-spin" /> : null}
                إرسال التذكرة
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#0d9488] rounded-lg flex items-center justify-center">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tickets.length}</p>
              <p className="text-sm text-gray-500">إجمالي التذاكر</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tickets.filter(t => t.status === 'resolved').length}</p>
              <p className="text-sm text-gray-500">محلولة</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tickets.filter(t => t.status === 'open' || t.status === 'in_progress').length}</p>
              <p className="text-sm text-gray-500">مفتوحة</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tickets.filter(t => t.priority === 'high' || t.priority === 'urgent').length}</p>
              <p className="text-sm text-gray-500">عاجلة</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tickets List */}
      <Card>
        <CardHeader>
          <CardTitle>التذاكر</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {tickets.length > 0 ? tickets.map((ticket) => (
              <div 
                key={ticket.id} 
                className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
                onClick={() => handleSelectTicket(ticket)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{ticket.subject}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      {getStatusBadge(ticket.status)}
                      {getPriorityBadge(ticket.priority)}
                      <Badge variant="outline">{ticket.category}</Badge>
                    </div>
                  </div>
                  <div className="text-left text-xs sm:text-sm">
                    <p className="text-gray-500">
                      {new Date(ticket.created_at).toLocaleDateString('ar-SA')}
                    </p>
                    {ticket.status === 'resolved' && (
                      <p className="text-green-600 font-medium mt-1">تم الحل</p>
                    )}
                  </div>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-gray-500">
                لا توجد تذاكر دعم حالياً
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ticket Dialog */}
      <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>{selectedTicket?.subject}</DialogTitle>
          </DialogHeader>
          {selectedTicket && (
            <div className="flex-1 overflow-hidden flex flex-col space-y-4">
              <div className="flex items-center gap-2">
                {getStatusBadge(selectedTicket.status)}
                {getPriorityBadge(selectedTicket.priority)}
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {selectedTicket.messages?.map((message: any) => (
                  <div 
                    key={message.id} 
                    className={`p-4 rounded-lg flex flex-col ${
                      message.is_admin_reply 
                        ? 'bg-[#0d9488]/10 mr-8' 
                        : 'bg-gray-100 dark:bg-gray-800 ml-8'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs overflow-hidden">
                        {message.user?.avatar ? (
                          <img src={message.user.avatar} alt="" />
                        ) : (
                          <span>{message.user?.name?.[0] || (message.is_admin_reply ? 'A' : 'M')}</span>
                        )}
                      </div>
                      <span className="font-medium text-sm">{message.user?.name || (message.is_admin_reply ? 'الدعم الفني' : 'أنا')}</span>
                      <span className="text-[10px] text-gray-500">
                        {new Date(message.created_at).toLocaleString('ar-SA')}
                      </span>
                    </div>
                    <p className="text-sm whitespace-pre-wrap">{message.message}</p>
                  </div>
                ))}
              </div>

              {selectedTicket.status !== 'resolved' && selectedTicket.status !== 'closed' && (
                <div className="flex gap-2 pt-2 border-t mt-auto">
                  <Textarea 
                    placeholder="اكتب ردك هنا..." 
                    className="flex-1 min-h-[80px]" 
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <div className="flex flex-col gap-2">
                    <Button 
                      size="sm" 
                      className="bg-[#0d9488] hover:bg-[#0f766e] flex-1"
                      onClick={handleReply}
                      disabled={isReplying || !replyText.trim()}
                    >
                      {isReplying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              )}
              {selectedTicket.status === 'resolved' && (
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-green-700 dark:text-green-300 text-center text-sm">
                  تم حل هذه التذكرة. إذا واجهت مشكلة أخرى يرجى فتح تذكرة جديدة.
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
