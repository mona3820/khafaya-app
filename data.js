// Video ids and titles were read from https://www.youtube.com/@khafayaegypt on 14 Dec 2026,
// and the list was refreshed against the channel on 15 Dec 2026.
const CHANNEL_URL = 'https://www.youtube.com/@khafayaegypt';
// الحلقات مرتّبة من الأحدث للأقدم. لإضافة حلقة جديدة: ضيف سطرها أول القايمة
// وخانة number تبقى أكبر رقم + ١، والباقي بيشتغل لوحده.
const EPISODES = [
  { number: 5, id: 'JdKa9uSB9Gs', title: 'حياتك في مصر القديمة: يوم واحد في حياة عامل الأهرامات | خفايا', duration: '7:57', thumb: 'https://i.ytimg.com/vi/JdKa9uSB9Gs/maxresdefault.jpg', alt: 'غلاف حلقة عامل الأهرامات: عيش بلدي وبصل وملح وكوباية جعة على صينية قش' },
  { number: 4, id: 'RtGtudH1Pxc', title: 'مين كان فرعون موسى؟ الاسم اللي النص سايبه مفتوح | خفايا', duration: '6:31', thumb: 'https://i.ytimg.com/vi/RtGtudH1Pxc/maxresdefault.jpg', alt: 'غلاف حلقة فرعون موسى: مومياء وقناع ذهبي في ضوء شمعة' },
  { number: 3, id: 'kmSypga9TM4', title: 'خفايا #3 | الأهرامات: الحقيقة اللي مش في الكتب', duration: '5:11', thumb: 'https://i.ytimg.com/vi/kmSypga9TM4/maxresdefault.jpg', alt: 'غلاف حلقة الأهرامات: راجل بيرسم هرم على بردية في ضوء الشموع' },
  { number: 2, id: '269akcMetUQ', title: 'نفرتيتي: الوجه اللي تحت الوجه | خفايا', duration: '6:24', thumb: 'https://i.ytimg.com/vi/269akcMetUQ/maxresdefault.jpg', alt: 'غلاف حلقة نفرتيتي: وجه الملكة بتاج ذهبي' },
  { number: 1, id: 'LdfZqXEV9JM', title: 'حتشبسوت: الملكة اللي حاولوا يمحوها من التاريخ | خفايا', duration: '5:02', thumb: 'https://i.ytimg.com/vi/LdfZqXEV9JM/maxresdefault.jpg', alt: 'غلاف حلقة حتشبسوت: كاهن بيبخّر في معبد بالليل' },
];
const SHORTS = [
  { id: '0pzZ-l4dMY0', title: 'بردية ايبوِر: إيه اللي فيها فعلًا؟', thumb: 'https://i.ytimg.com/vi/0pzZ-l4dMY0/oardefault.jpg', alt: 'غلاف شورت بردية ايبوِر: بردية على أرضية حجرية' },
  { id: 'bLHYfCp6iwU', title: 'مفيش اسم… وكل اسم تخمين', thumb: 'https://i.ytimg.com/vi/bLHYfCp6iwU/oardefault.jpg', alt: 'غلاف شورت: نقش فرعوني وكلمة مفيش اسم' },
  { id: 'GTva_BI4lhw', title: 'أقدم ذكر لإسرائيل: مسلة مرنبتاح', thumb: 'https://i.ytimg.com/vi/GTva_BI4lhw/oardefault.jpg', alt: 'غلاف شورت مسلة مرنبتاح: حجر منقوش بالهيروغليفية' },
  { id: 'nKbA-ViQtkA', title: 'اسم رعمسيس جه من مدينة مش من ملك', thumb: 'https://i.ytimg.com/vi/nKbA-ViQtkA/oardefault.jpg', alt: 'غلاف شورت: خرطوش ملكي على حجر' },
  { id: 'KPkLxC2n2sc', title: 'اسم فرعون موسى مش موجود في النص', thumb: 'https://i.ytimg.com/vi/KPkLxC2n2sc/oardefault.jpg', alt: 'غلاف شورت: جدار معبد منقوش وكلمة ولا اسم ولا لقب' },
  { id: 'urJ3gNJZ5pg', title: 'فراغ جوّه الهرم محدش يعرف شكله', thumb: 'https://i.ytimg.com/vi/urJ3gNJZ5pg/oardefault.jpg', alt: 'غلاف شورت: ممر حجري جوه الهرم' },
  { id: 'CJMpFcj4I58', title: 'أرقام الهرم الكبير الحقيقية', thumb: 'https://i.ytimg.com/vi/CJMpFcj4I58/oardefault.jpg', alt: 'غلاف شورت: الهرم الكبير بالليل' },
  { id: 'sNSuIqypbJc', title: 'توقيع العمال جوّه الهرم سنة ١٨٣٧', thumb: 'https://i.ytimg.com/vi/sNSuIqypbJc/oardefault.jpg', alt: 'غلاف شورت: كتابة العمال على سقف حجري' },
  { id: 'p-_mfM2hJr8', title: 'مين قال إن الأهرامات بناها عبيد؟', thumb: 'https://i.ytimg.com/vi/p-_mfM2hJr8/oardefault.jpg', alt: 'غلاف شورت: نحات بيشتغل على حجر' },
  { id: 'O5bhsIW5MD8', title: 'اسم الهرم الكبير الحقيقي مش اللي إحنا عارفينه', thumb: 'https://i.ytimg.com/vi/O5bhsIW5MD8/oardefault.jpg', alt: 'غلاف شورت: الهرم من بعيد والصحرا حواليه' },
  { id: '47ap_3KsufA', title: 'مين بيكتب التاريخ؟ | خفايا', thumb: 'https://i.ytimg.com/vi/47ap_3KsufA/oardefault.jpg', alt: 'غلاف شورت: كتب قديمة وشمعة' },
  { id: 'Q1TjEpMkmts', title: 'عشرين سنة بعد موتها بدأ محو اسمها | خفايا', thumb: 'https://i.ytimg.com/vi/Q1TjEpMkmts/oardefault.jpg', alt: 'غلاف شورت: جدار معبد ونقش بيتمسح' },
  { id: 'YHaMFlaypBU', title: 'الضرس اللي أثبت هويتها… مش بتاعها | خفايا', thumb: 'https://i.ytimg.com/vi/YHaMFlaypBU/oardefault.jpg', alt: 'غلاف شورت: تفاصيل مومياء' },
  { id: '5RpRMOb3OGs', title: 'حد قرر يمسح اسمها من التاريخ | خفايا', thumb: 'https://i.ytimg.com/vi/5RpRMOb3OGs/oardefault.jpg', alt: 'غلاف شورت: خرطوش ملكي محفور على حجر' },
  { id: 'OXOaozlNd1o', title: 'ملكة حكمت مصر… ومسحوا اسمها من كل حجر | خفايا', thumb: 'https://i.ytimg.com/vi/OXOaozlNd1o/oardefault.jpg', alt: 'غلاف شورت: مقبرة ملكية بالليل' },
];
