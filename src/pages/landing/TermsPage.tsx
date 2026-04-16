export default function TermsPage() {
  return (
    <div className="py-12" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">الشروط والأحكام</h1>
        
        <div className="prose max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. مقدمة</h2>
            <p className="text-gray-600 mb-4">
              مرحباً بك في منصة Rork Store. باستخدامك لهذه المنصة، فإنك توافق على الالتزام بالشروط والأحكام التالية.
              يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. التعريفات</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>"المنصة" تشير إلى موقع Rork Store وخدماته.</li>
              <li>"المستخدم" يشير إلى أي شخص يستخدم المنصة.</li>
              <li>"التاجر" يشير إلى المستخدم الذي ينشئ متجراً إلكترونياً على المنصة.</li>
              <li>"العميل" يشير إلى المشتري من المتاجر الإلكترونية.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. التسجيل والحساب</h2>
            <p className="text-gray-600 mb-4">
              للوصول إلى بعض ميزات المنصة، يجب عليك إنشاء حساب. أنت مسؤول عن الحفاظ على سرية 
              معلومات حسابك وكلمة المرور، وعن جميع الأنشطة التي تتم تحت حسابك.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. الاشتراكات والدفع</h2>
            <p className="text-gray-600 mb-4">
              بعض خدماتنا تتطلب اشتراكاً مدفوعاً. يتم تحديد الرسوم والاشتراكات في صفحة الأسعار. 
              جميع المدفوعات غير قابلة للاسترداد ما لم يُنص على خلاف ذلك.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. الملكية الفكرية</h2>
            <p className="text-gray-600 mb-4">
              جميع المحتويات والمواد المتاحة على المنصة محمية بموجب قوانين الملكية الفكرية. 
              لا يجوز نسخ أو توزيع أو تعديل أي محتوى دون إذن كتابي مسبق.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. المسؤولية</h2>
            <p className="text-gray-600 mb-4">
              نحن غير مسؤولين عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام المنصة. 
              التجار مسؤولون عن المحتوى والمنتجات المعروضة في متاجرهم.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. التعديلات</h2>
            <p className="text-gray-600 mb-4">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطار المستخدمين بأي تغييرات جوهرية.
              استمرارك في استخدام المنصة بعد التعديلات يعني قبولك للشروط الجديدة.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. التواصل</h2>
            <p className="text-gray-600 mb-4">
              للاستفسارات حول هذه الشروط، يرجى التواصل معنا على:
              <br />
              البريد الإلكتروني: support@rork.store
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
