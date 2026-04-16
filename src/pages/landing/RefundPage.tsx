export default function RefundPage() {
  return (
    <div className="py-12" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">سياسة الإرجاع والاسترداد</h1>
        
        <div className="prose max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. سياسة الاشتراكات</h2>
            <p className="text-gray-600 mb-4">
              يمكنك إلغاء اشتراكك في أي وقت. عند الإلغاء، ستستمر في الوصول إلى خدماتك 
              حتى نهاية فترة الاشتراك الحالية. لا يتم استرداد المبالغ للفترات المدفوعة مسبقاً.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. فترة التجربة</h2>
            <p className="text-gray-600 mb-4">
              نقدم 14 يوماً تجربة مجانية لجميع المستخدمين الجدد. يمكنك إلغاء حسابك خلال 
              فترة التجربة دون أي رسوم.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. حالات الاسترداد</h2>
            <p className="text-gray-600 mb-4">
              قد ننظر في طلبات الاسترداد في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>مشاكل تقنية غير قابلة للحل من جانبنا</li>
              <li>عدم تقديم الخدمات المتفق عليها</li>
              <li>الاشتراك بالخطأ أو التكرار</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. كيفية طلب استرداد</h2>
            <p className="text-gray-600 mb-4">
              لطلب استرداد، يرجى التواصل مع فريق الدعم الفني عبر:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>إنشاء تذكرة دعم في لوحة التحكم</li>
              <li>إرسال بريد إلكتروني إلى: support@rork.store</li>
            </ul>
            <p className="text-gray-600 mt-4">
              يرجى تضمين سبب طلب الاسترداد وتفاصيل الاشتراك.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. معالجة الاسترداد</h2>
            <p className="text-gray-600 mb-4">
              يتم مراجعة طلبات الاسترداد خلال 5-10 أيام عمل. إذا تم الموافقة على الاسترداد، 
              سيتم إعادة المبلغ إلى نفس طريقة الدفع المستخدمة في غضون 5-14 يوم عمل.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. استثناءات</h2>
            <p className="text-gray-600 mb-4">
              لا يتم استرداد المبالغ في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>انتهاء فترة الاشتراك</li>
              <li>انتهاك شروط الاستخدام</li>
              <li>الطلب بعد مرور 30 يوماً من الدفع</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. التواصل</h2>
            <p className="text-gray-600 mb-4">
              للاستفسارات حول سياسة الإرجاع، يرجى التواصل معنا على:
              <br />
              البريد الإلكتروني: support@rork.store
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
