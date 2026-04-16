export default function CommercialTermsPage() {
  return (
    <div className="py-12" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">الشروط التجارية</h1>
        
        <div className="prose max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. التعريفات</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>"المنصة" تشير إلى موقع Rork Store وخدماته.</li>
              <li>"التاجر" يشير إلى الشخص أو الكيان الذي يستخدم المنصة لبيع المنتجات.</li>
              <li>"العميل" يشير إلى الشخص الذي يشتري من التجار عبر المنصة.</li>
              <li>"العمولة" تشير إلى النسبة المئوية التي تقتطعها المنصة من كل عملية بيع.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. رسوم المنصة</h2>
            <p className="text-gray-600 mb-4">
              تقتطع المنصة نسبة 2.5% من كل عملية بيع ناجحة بالإضافة إلى رسوم بوابة الدفع 
              (تختلف حسب طريقة الدفع). لا توجد رسوم إعداد أو رسوم شهرية إضافية.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. دورة التسوية</h2>
            <p className="text-gray-600 mb-4">
              يتم تسوية المدفوعات للتجار أسبوعياً كل يوم أحد. يجب أن يكون رصيدك 
              100 ريال على الأقل ليتم التحويل.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. سياسة الاسترجاع</h2>
            <p className="text-gray-600 mb-4">
              عندما يطلب العميل استرجاع مبلغ، يتم خصم المبلغ من رصيد التاجر. 
              إذا كان الرصيد غير كافٍ، يتم خصمه من التسوية القادمة.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. المنتجات المحظورة</h2>
            <p className="text-gray-600 mb-4">
              يُحظر بيع المنتجات التالية على المنصة:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>المنتجات المقلدة أو المزيفة</li>
              <li>الأدوية والمكملات الغذائية غير المرخصة</li>
              <li>الأسلحة والمتفجرات</li>
              <li>المحتوى غير القانوني</li>
              <li>المنتجات التي تنتهك حقوق الملكية الفكرية</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. التزامات التاجر</h2>
            <p className="text-gray-600 mb-4">
              يتعهد التاجر بما يلي:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>تقديم معلومات دقيقة عن المنتجات</li>
              <li>الوفاء بالطلبات في الوقت المحدد</li>
              <li>الرد على استفسارات العملاء</li>
              <li>الالتزام بسياسة الإرجاع المعتمدة</li>
              <li>عدم المنافسة غير العادلة</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. الإلغاء والإنهاء</h2>
            <p className="text-gray-600 mb-4">
              نحتفظ بالحق في إلغاء أو تعليق حساب أي تاجر ينتهك هذه الشروط. 
              يمكن للتاجر إنهاء حسابه في أي time مع الالتزام بإكمال الطلبات المعلقة.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. التعديلات</h2>
            <p className="text-gray-600 mb-4">
              نحتفظ بالحق في تعديل هذه الشروط التجارية في أي وقت. سيتم إخطار التجار 
              بأي تغييرات جوهرية قبل 30 يوماً من تطبيقها.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">9. التواصل</h2>
            <p className="text-gray-600 mb-4">
              للاستفسارات حول الشروط التجارية، يرجى التواصل معنا على:
              <br />
              البريد الإلكتروني: commercial@rork.store
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
