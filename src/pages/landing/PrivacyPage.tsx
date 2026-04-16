export default function PrivacyPage() {
  return (
    <div className="py-12" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">سياسة الخصوصية</h1>
        
        <div className="prose max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. مقدمة</h2>
            <p className="text-gray-600 mb-4">
              نحن في Rork Store نلتزم بحماية خصوصيتك. تصفح هذه السياسة كيفية جمعنا واستخدامنا 
              وحمايتنا لمعلوماتك الشخصية.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. المعلومات التي نجمعها</h2>
            <p className="text-gray-600 mb-4">نقوم بجمع المعلومات التالية:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>معلومات الحساب (الاسم، البريد الإلكتروني، رقم الهاتف)</li>
              <li>معلومات الدفع</li>
              <li>معلومات المتجر والمنتجات</li>
              <li>بيانات الاستخدام والتحليلات</li>
              <li>معلومات الجهاز والمتصفح</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. كيفية استخدام المعلومات</h2>
            <p className="text-gray-600 mb-4">نستخدم معلوماتك للأغراض التالية:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>تقديم خدمات المنصة وتحسينها</li>
              <li>معالجة المدفوعات والطلبات</li>
              <li>التواصل معك بخصوص حسابك</li>
              <li>إرسال التحديثات والعروض (بموافقتك)</li>
              <li>التحليلات والإحصائيات</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. حماية المعلومات</h2>
            <p className="text-gray-600 mb-4">
              نتخذ إجراءات أمنية مناسبة لحماية معلوماتك من الوصول غير المصرح به أو التعديل 
              أو الإفصاح أو الإتلاف. نستخدم تشفير SSL لحماية نقل البيانات.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. مشاركة المعلومات</h2>
            <p className="text-gray-600 mb-4">
              لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك المعلومات مع:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>مزودي الخدمات الذين يساعدوننا في تشغيل المنصة</li>
              <li>الجهات القانونية عند الضرورة</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. حقوقك</h2>
            <p className="text-gray-600 mb-4">لديك الحق في:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>الوصول إلى معلوماتك الشخصية</li>
              <li>تصحيح المعلومات غير الدقيقة</li>
              <li>حذف معلوماتك (مع مراعاة المتطلبات القانونية)</li>
              <li>الاعتراض على معالجة معلوماتك</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. ملفات تعريف الارتباط (Cookies)</h2>
            <p className="text-gray-600 mb-4">
              نستخدم ملفات تعريف الارتباط لتحسين تجربتك على المنصة. يمكنك ضبط إعدادات المتصفح 
              لرفض ملفات تعريف الارتباط، لكن هذا قد يؤثر على بعض الوظائف.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. التواصل</h2>
            <p className="text-gray-600 mb-4">
              للاستفسارات حول سياسة الخصوصية، يرجى التواصل معنا على:
              <br />
              البريد الإلكتروني: privacy@rork.store
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
