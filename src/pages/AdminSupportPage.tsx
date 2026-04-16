import { useState, useEffect } from 'react';
import {
  MessageCircle,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  Loader2,
  Filter,
  User,
  Search,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import api, { supportApi } from '@/services/api';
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

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [resolveText, setResolveText] = useState('');
  const [isResolving, setIsResolving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setIsLoading(true);
      const res = await api.admin.support.getAll();
      if (res.success) {
        setTickets(res.data);
      }
    } catch (error) {
      toast.error('فشل في تحميل تذاكر الدعم');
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
        fetchTickets();
      }
    } catch (error) {
      toast.error('فشل في إرسال الرد');
    } finally {
      setIsReplying(false);
    }
  };

  const handleResolve = async () => {
    if (!selectedTicket) return;

    try {
      setIsResolving(true);
      const res = await api.admin.support.resolve(selectedTicket.id, resolveText);
      if (res.success) {
        toast.success(res.message);
        setResolveText('');
        setSelectedTicket(null);
        fetchTickets();
      }
    } catch (error) {
      toast.error('فشل في تحديث حالة التذكرة');
    } finally {
      setIsResolving(false);
    }
  };

  const filteredTickets = tickets.filter(t => {
    const matchesSearch = t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.user?.name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || t.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#1e40af]" />
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">إدارة الدعم الفني</h1>
          <p className="text-gray-500 dark:text-gray-400">
            متابعة وحل مشاكل التجار والمتاجر
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            placeholder="البحث في التذاكر أو التجار..." 
            className="pr-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select 
            className="border rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-sm"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">كل الحالات</option>
            <option value="open">مفتوحة</option>
            <option value="in_progress">قيد المعالجة</option>
            <option value="resolved">محلولة</option>
          </select>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 text-gray-400 text-sm">
                  <th className="p-4 font-medium">التذكرة</th>
                  <th className="p-4 font-medium">التاجر</th>
                  <th className="p-4 font-medium">الفئة</th>
                  <th className="p-4 font-medium">الحالة</th>
                  <th className="p-4 font-medium">تاريخ الإنشاء</th>
                  <th className="p-4 font-medium">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-gray-900 dark:text-white">{ticket.subject}</div>
                      <div className="text-xs text-gray-500 line-clamp-1">{ticket.latest_message?.message}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                          <User className="w-4 h-4" />
                        </div>
                        <div className="text-sm">
                          <p className="font-medium">{ticket.user?.name}</p>
                          <p className="text-xs text-gray-500">{ticket.user?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline" className="font-normal">
                        {ticket.category}
                      </Badge>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(ticket.status)}
                    </td>
                    <td className="p-4 text-sm text-gray-500">
                      {new Date(ticket.created_at).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="p-4">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        onClick={() => handleSelectTicket(ticket)}
                      >
                        <ExternalLink className="w-4 h-4 ml-1" />
                        عرض وحل
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredTickets.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              لا توجد تذاكر دعم تطابق معايير البحث
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col">
          <DialogHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-xl">{selectedTicket?.subject}</DialogTitle>
              <div className="flex items-center gap-2">
                {selectedTicket && getStatusBadge(selectedTicket.status)}
              </div>
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{selectedTicket?.user?.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{selectedTicket && new Date(selectedTicket.created_at).toLocaleString('ar-SA')}</span>
              </div>
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-hidden flex gap-6 pt-4">
            {/* Messages Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
                {selectedTicket?.messages?.map((msg: any) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col max-w-[85%] ${msg.is_admin_reply ? 'mr-auto items-end' : 'ml-auto'}`}
                  >
                    <div className={`p-4 rounded-2xl text-sm ${
                      msg.is_admin_reply 
                        ? 'bg-blue-600 text-white rounded-tr-none' 
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-tl-none'
                    }`}>
                      {msg.message}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1 px-2">
                      {new Date(msg.created_at).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>

              {selectedTicket?.status !== 'resolved' && (
                <div className="flex gap-2 p-2 border rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <Textarea 
                    placeholder="اكتب ردك للتاجر..." 
                    className="border-0 bg-transparent focus-visible:ring-0 min-h-[60px] resize-none"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <Button 
                    className="self-end bg-blue-600 hover:bg-blue-700 h-10 w-10 p-0 rounded-full"
                    disabled={isReplying || !replyText.trim()}
                    onClick={handleReply}
                  >
                    {isReplying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </Button>
                </div>
              )}
            </div>

            {/* Resolve Sidebar */}
            {selectedTicket?.status !== 'resolved' && (
              <div className="w-64 border-r pr-6 flex flex-col gap-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  حل المشكلة
                </h3>
                <p className="text-xs text-gray-500">
                  سيتم إخطار التاجر بأن مشكلته قد تم حلها. يمكنك إضافة رسالة ختامية.
                </p>
                <Textarea 
                  placeholder="رسالة الحل (اختياري)..." 
                  className="text-sm min-h-[100px]"
                  value={resolveText}
                  onChange={(e) => setResolveText(e.target.value)}
                />
                <Button 
                  className="bg-green-600 hover:bg-green-700 gap-2 mt-auto"
                  onClick={handleResolve}
                  disabled={isResolving}
                >
                  {isResolving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                  تأكيد حل المشكلة
                </Button>
              </div>
            )}
            {selectedTicket?.status === 'resolved' && (
              <div className="w-64 border-r pr-6 flex flex-col items-center justify-center text-center gap-3">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg text-green-700">تم حل التذكرة</h3>
                <p className="text-xs text-gray-500">
                  حُلَّت هذه المشكلة بتاريخ {new Date(selectedTicket.resolved_at).toLocaleDateString('ar-SA')}
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
