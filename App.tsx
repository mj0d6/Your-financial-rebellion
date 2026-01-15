
import React, { useState, useRef } from 'react';
import { 
  Copy, 
  CheckCircle, 
  CreditCard, 
  ShieldCheck, 
  Plane, 
  ConciergeBell, 
  Infinity as InfinityIcon,
  Zap, 
  Gift, 
  ExternalLink,
  Info,
  Lock,
  Calendar,
  User,
  Hash,
  Wallet,
  ArrowUpRight,
  Smartphone,
  Plus,
  ShieldAlert,
  TextCursorInput,
  Check,
  Trophy,
  Crown,
  Sparkles,
  Rocket,
  Flame,
  Star,
  Gem,
  Compass
} from 'lucide-react';

// Reusable Copy Info Row Component
interface InfoRowProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  isCardNumber?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value, icon, isCardNumber }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value.replace(/\s/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div 
      onClick={handleCopy}
      className="group relative flex flex-row items-center justify-between p-4 bg-white border border-slate-200 rounded-xl cursor-pointer hover:border-amber-500/50 hover:shadow-md transition-all duration-300 active:scale-[0.98] w-full"
    >
      <div className="flex flex-row items-center gap-3">
        <div className={`p-2 rounded-lg transition-all ${isCardNumber ? 'bg-blue-600/10 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 'bg-amber-500/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-white'}`}>
          {React.cloneElement(icon as React.ReactElement, { className: "w-4 h-4" })}
        </div>
        <div className="text-right">
          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">
            {label}
          </span>
          <span className={`block text-[14px] sm:text-base font-bold tracking-wider ${isCardNumber ? 'text-[#1a2b5d] font-sans' : 'text-slate-900 font-mono'}`}>
            {value}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 mr-auto ml-0">
        {copied ? (
          <div className="flex items-center gap-1 text-green-600 font-bold text-[10px] sm:text-[11px]">
            <CheckCircle className="w-3 h-3 animate-bounce" />
            <span>تم النسخ</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100 group-hover:bg-amber-50 group-hover:border-amber-200 transition-all">
             <span className="text-[10px] font-bold text-slate-400 group-hover:text-amber-600">نسخ</span>
             <Copy className="w-3 h-3 text-slate-300 group-hover:text-amber-500 transition-colors" />
          </div>
        )}
      </div>
    </div>
  );
};

// Feature Card Component
interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureProps> = ({ icon, title, description }) => (
  <div className="p-5 bg-white border border-slate-100 rounded-2xl hover:border-amber-500/30 hover:shadow-lg transition-all group relative overflow-hidden text-right w-full">
    <div className="absolute top-0 left-0 w-20 h-20 bg-amber-500/5 blur-xl -ml-10 -mt-10 group-hover:bg-amber-500/10 transition-all"></div>
    <div className="w-10 h-10 bg-gradient-to-br from-amber-500/10 to-amber-600/5 rounded-xl flex items-center justify-center mb-3 group-hover:rotate-6 transition-transform">
      {icon}
    </div>
    <h3 className="text-[12px] font-bold mb-1.5 text-slate-900 group-hover:text-amber-600 transition-colors">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-[11px]">{description}</p>
  </div>
);

// New Motivational Slider Component with updated phrases
const MotivationalSlider: React.FC = () => {
  const phrases = [
    { text: "قوتك الشرائية ما تحب القيود", icon: <Zap className="w-4 h-4" />, color: "from-blue-600 to-blue-800" },
    { text: "تمرّد على حدود الشراء… وعيش الرفاهية بطريقتك", icon: <Flame className="w-4 h-4" />, color: "from-amber-500 to-amber-700" },
    { text: "ارفع السقف… وخلّ الباقي يلحقك", icon: <Rocket className="w-4 h-4" />, color: "from-slate-700 to-slate-900" },
    { text: "اشترِ وكأن لا سقف للرفاهية", icon: <Gem className="w-4 h-4" />, color: "from-blue-700 to-blue-900" },
    { text: "الترف ما يطلب إذن ، يطلب كاش", icon: <Crown className="w-4 h-4" />, color: "from-amber-600 to-amber-800" },
    { text: "قواعد الشراء ؟ والرصيد لايسمح خليها لغيرك", icon: <ShieldAlert className="w-4 h-4" />, color: "from-slate-800 to-black" },
    { text: "رفاهية جريئة… مثل شخصيتك", icon: <Sparkles className="w-4 h-4" />, color: "from-amber-400 to-amber-600" },
    { text: "ابدأ تمرّدك المالي الآن", icon: <Trophy className="w-4 h-4" />, color: "from-blue-500 to-blue-700" },
    { text: "Signature Prestige: حيث الرفاهية هي الأصل", icon: <Star className="w-4 h-4" />, color: "from-amber-500 to-amber-800" },
  ];

  // Double the list for infinite loop effect
  const extendedPhrases = [...phrases, ...phrases];

  return (
    <div className="w-full py-16 overflow-hidden relative pause-marquee">
      <div className="container mx-auto px-5 mb-8 text-right">
        <span className="text-amber-600 font-black text-[10px] uppercase tracking-widest block mb-2">Financial Rebellion</span>
        <h2 className="text-2xl font-black text-slate-900">طموحك المالي.. لا يعرف المستحيل</h2>
      </div>
      
      <div className="relative flex">
        <div className="animate-marquee flex gap-4 pr-4">
          {extendedPhrases.map((item, idx) => (
            <div 
              key={idx} 
              className={`flex-shrink-0 w-[260px] h-[130px] rounded-3xl bg-gradient-to-br ${item.color} p-6 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:scale-105 transition-transform cursor-default`}
            >
              <div className="absolute top-0 left-0 w-full h-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start">
                <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl text-white">
                  {item.icon}
                </div>
                <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center opacity-40">
                  <span className="text-[10px] text-white font-bold">{idx % phrases.length + 1}</span>
                </div>
              </div>
              <p className="text-white font-extrabold text-[13px] leading-relaxed text-right">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Blur Edges */}
      <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-slate-50 to-transparent z-20 pointer-events-none"></div>
      <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-slate-50 to-transparent z-20 pointer-events-none"></div>
    </div>
  );
};

const App: React.FC = () => {
  const cardData = {
    number: "4000 6700 2986 0931",
    name: "MAJED",
    expiry: "01/29",
    ccv: "153"
  };

  const balance = "62,374.27";
  const userImage = "https://j.top4top.io/p_36675wlhp1.jpg";
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-amber-500 selection:text-white overflow-x-hidden font-['Tajawal'] antialiased text-right pb-10" dir="rtl">
      {/* Background Decor */}
      <div className="fixed top-[-5%] left-[-5%] -z-10 w-[70vw] h-[70vw] bg-amber-500/5 blur-[80px] rounded-full"></div>
      <div className="fixed bottom-[-5%] right-[-5%] -z-10 w-[70vw] h-[70vw] bg-blue-500/5 blur-[80px] rounded-full"></div>

      {/* Header / Hero */}
      <header className="container mx-auto px-5 pt-10 pb-6 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-600 text-[10px] font-black mb-5 shadow-sm uppercase tracking-wider backdrop-blur-md">
          <Zap className="w-3 h-3 fill-amber-500" />
          Urpay Signature Prestige
        </div>
        <h1 className="text-3xl font-black mb-3 leading-tight tracking-tight text-slate-900">
          بطاقة صُممت <span className="gradient-text">لك خصيصاً</span>
        </h1>
        <p className="text-[13px] text-slate-500 font-bold max-w-[300px]">
          وقوة شرائية ، تجعلك متمرد في الرفاهية
        </p>
      </header>

      {/* Main Experience Section */}
      <section className="container mx-auto px-5 relative">
        <div className="flex flex-col items-center w-full max-w-md mx-auto">
          
          {/* Card Showcase */}
          <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
            className="relative w-full aspect-[1.58/1] cursor-pointer group mb-8"
          >
            <div 
              className="absolute inset-0 bg-amber-500/10 blur-[40px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 rounded-full"
              style={{ transform: `translate3d(${rotate.y * 1.5}px, ${rotate.x * 1.5}px, -20px)` }}
            ></div>
            <div 
              className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-white/40 transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                boxShadow: isHovered 
                  ? `${-rotate.y}px ${rotate.x}px 25px -5px rgba(251, 191, 36, 0.15), 0 15px 35px -10px rgba(0,0,0,0.15)` 
                  : '0 15px 35px -10px rgba(0,0,0,0.1)'
              }}
            >
              <img src={userImage} className="w-full h-full object-cover select-none pointer-events-none" alt="Signature Card" />
            </div>
            <div className="absolute -top-2 -right-2 bg-amber-500 text-white px-2.5 py-1 rounded-full font-black text-[9px] z-50 shadow-md flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
              بـطـاقـة نـشـطـة
            </div>
          </div>

          {/* Account Balance Widget */}
          <div className="w-full mb-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm relative overflow-hidden">
              <div className="flex flex-row items-center justify-between relative z-10">
                <div className="flex flex-row items-center gap-3.5">
                  <div className="w-11 h-11 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-md">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <h2 className="text-slate-400 text-[9px] font-bold uppercase tracking-wide mb-0.5">إجمالي رصيد الحساب</h2>
                    <div className="flex flex-row items-baseline justify-start gap-1">
                      <span className="text-2xl font-black text-slate-900 tabular-nums leading-none">{balance}</span>
                      <span className="text-amber-600 font-bold text-[11px]">ريال</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-[10px] font-bold">
                  <ArrowUpRight className="w-3 h-3" />
                  +2.4%
                </div>
              </div>
            </div>
          </div>

          {/* Card Info Section */}
          <div className="w-full space-y-4">
             <div className="text-right mb-5">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">بيانات البطاقة الرقمية</span>
                <h3 className="text-lg font-black text-slate-800 mt-1">انسخ البيانات لإضافتها في Apple Pay</h3>
                <div className="flex flex-row items-start justify-start gap-2.5 mt-3 text-slate-500 text-[11px] leading-relaxed bg-amber-50/40 p-4 rounded-xl border border-amber-100">
                   <Info className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                   <p className="text-right">استخدم ميزة النسخ السريع لكل حقل لتسهيل عملية الإدخال اليدوي في ابل بي.</p>
                </div>
             </div>

             <div className="grid grid-cols-1 gap-3">
                <InfoRow label="رقم البطاقة :" value={cardData.number} icon={<Hash />} isCardNumber={true} />
                <InfoRow label="اسم صاحب البطاقة" value={cardData.name} icon={<User />} />
                <div className="grid grid-cols-2 gap-3">
                  <InfoRow label="تاريخ الإنتهاء" value={cardData.expiry} icon={<Calendar />} />
                  <InfoRow label="رمز الـCVV" value={cardData.ccv} icon={<Lock />} />
                </div>
             </div>

             {/* Apple Pay Setup Guide */}
             <div className="pt-12 w-full text-right">
                <div className="text-right mb-6">
                   <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black text-white rounded-lg mb-3 shadow-sm">
                      <Smartphone className="w-3.5 h-3.5 text-amber-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Apple Wallet Guide</span>
                   </div>
                   <h3 className="text-xl font-black text-slate-900">خطوات إضافة البطاقة في Apple Pay</h3>
                   <p className="text-slate-400 mt-1 font-medium text-[11px]">اتبع التعليمات لتفعيل بطاقتك على جهاز الايفون</p>
                </div>

                <div className="space-y-4 relative text-right">
                   {/* Timeline Line */}
                   <div className="absolute right-[19px] top-4 bottom-4 w-[2px] bg-slate-200 opacity-60"></div>

                   {[
                     { 
                       icon: <Smartphone className="w-4 h-4" />, 
                       title: "افتح تطبيق Wallet", 
                       desc: "توجه إلى شاشة التطبيقات وافتح تطبيق المحفظة الرسمي." 
                     },
                     { 
                       icon: <Plus className="w-4 h-4" />, 
                       title: "النقر على علامة (+) في الأعلى", 
                       desc: "ستجد علامة الزائد في الزاوية العلوية لبدء إضافة بطاقة دفع جديدة." 
                     },
                     { 
                       icon: <CreditCard className="w-4 h-4" />, 
                       title: "اختيار (بطاقة سحب أو ائتمان)", 
                       desc: "من قائمة الخيارات المتاحة، حدد الخيار الأول لإضافة بطاقة بنكية." 
                     },
                     { 
                       icon: <TextCursorInput className="w-4 h-4" />, 
                       title: "النقر على (إدخال بيانات البطاقة يدوياً)", 
                       desc: "اختر الإدخال اليدوي لتتمكن من لصق البيانات المنسوخة." 
                     },
                     { 
                       icon: <Copy className="w-4 h-4" />, 
                       title: "لصق البيانات المنسوخة", 
                       desc: "قم بلصق رقم البطاقة والبيانات في الحقول المخصصة لها بدقة." 
                     },
                     { 
                       icon: <ShieldAlert className="w-4 h-4" />, 
                       title: "إكمال عملية التحقق (OTP)", 
                       desc: "أدخل الرمز الذي سيصلك عبر الرسالة النصية لتفعيل البطاقة فوراً." 
                     }
                   ].map((step, idx) => (
                     <div key={idx} className="flex items-start gap-5 group relative z-10 text-right">
                        <div className="flex-shrink-0 w-10 h-10 bg-white border-2 border-slate-100 rounded-xl flex items-center justify-center font-black text-[12px] shadow-sm group-hover:border-blue-500 transition-all duration-300">
                           <span className="text-slate-900 group-hover:text-blue-600 tabular-nums">{idx + 1}</span>
                        </div>
                        <div className="flex-grow pt-1 text-right">
                           <div className="flex flex-row items-center justify-start gap-2 mb-1.5">
                              <span className="p-1.5 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">{step.icon}</span>
                              <h4 className="font-bold text-[13px] text-slate-900 group-hover:text-blue-700 transition-colors">{step.title}</h4>
                           </div>
                           <p className="text-slate-400 text-[11px] leading-relaxed pl-6">{step.desc}</p>
                        </div>
                     </div>
                   ))}
                </div>

                {/* Success/Action Message Box */}
                <div className="mt-10 p-7 bg-[#1a2b5d] rounded-[2rem] text-white text-right shadow-2xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-white/10 transition-all"></div>
                   <div className="relative z-10">
                      <div className="w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-4 border border-green-500/30">
                        <Check className="w-5 h-5" />
                      </div>
                      <h4 className="text-[17px] font-black mb-1.5">بطاقتك جاهزة للاستخدام الآن!</h4>
                      <p className="text-blue-100 text-[12px] opacity-90 leading-relaxed mb-5">تمتع بتجربة دفع آمنة وسريعة مع Signature Prestige.</p>
                      <div className="bg-white/10 h-[1.5px] w-full mb-5"></div>
                      <p className="text-amber-400 text-[13px] font-black leading-relaxed">
                        ابدأ الآن بتمردك المالي لأن قوتك الشرائية ماتحب القيود
                      </p>
                   </div>
                </div>
             </div>
          </div>

          {/* Security Features */}
          <div className="mt-10 grid grid-cols-2 gap-4 w-full">
             <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-2xl flex flex-row items-center gap-3 hover:shadow-lg transition-all border-b-2 border-b-amber-500/20">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <Lock className="w-4.5 h-4.5 text-amber-600" />
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-[11px] text-slate-900 leading-tight">أمان Signature</h4>
                  <p className="text-[9px] text-slate-400 mt-1">تشفير وحماية فائقة</p>
                </div>
             </div>
             <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-2xl flex flex-row items-center gap-3 hover:shadow-lg transition-all border-b-2 border-b-blue-500/20">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <ShieldCheck className="w-4.5 h-4.5 text-blue-600" />
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-[11px] text-slate-900 leading-tight">تحكم كامل</h4>
                  <p className="text-[9px] text-slate-400 mt-1">إدارة فورية للتطبيق</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Motivational Slider Section */}
      <MotivationalSlider />

      {/* Benefits Section */}
      <section className="container mx-auto px-5 py-14">
        <div className="text-right mb-8">
          <h2 className="text-2xl font-black mb-2 text-slate-900">مزايا لا محدودة</h2>
          <p className="text-slate-500 text-[12px] opacity-80 leading-relaxed font-medium">
            باقة مختارة تليق بنخبة عملاء السجنتشر حول العالم.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <FeatureItem icon={<Plane className="text-amber-600 w-5 h-5" />} title="صالات المطارات الملكية" description="استمتع بهدوء وخصوصية في أكثر من 1000 صالة مطار عالمية فاخرة." />
          <FeatureItem icon={<ConciergeBell className="text-amber-600 w-5 h-5" />} title="الكونسيرج الشخصي" description="مساعدك الشخصي المتميز متاح دائماً على مدار الساعة ليتولى أدق التفاصيل." />
          <FeatureItem icon={<Gift className="text-amber-600 w-5 h-5" />} title="عروض Lifestyle النخبوية" description="عروض استثنائية وبوابات حصرية لأفخم المتاجر والمطاعم العالمية." />
          <FeatureItem icon={<ShieldCheck className="text-amber-600 w-5 h-5" />} title="تأمين سفر شامل" description="سافر بطمأنينة مطلقة مع تغطية تأمينية عالمية شاملة تمنحك ولعائلتك الحماية." />
          <FeatureItem icon={<InfinityIcon className="text-amber-600 w-5 h-5" />} title="قوة شرائية بلا قيود" description="قوة مالية لا تعرف القيود مع حدود ائتمانية تمنحك الحرية الكاملة." />
          <FeatureItem icon={<ExternalLink className="text-amber-600 w-5 h-5" />} title="حماية المقتنيات" description="استثمر في مقتنياتك مع حماية فائقة ضد التلف وضمان ممتد يضاعف القيمة." />
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-5 py-10 border-t border-slate-200">
        <div className="flex flex-col items-center gap-8 text-slate-400 text-[10px] font-bold">
          <div className="flex flex-row items-center justify-between w-full">
            <a href="#" className="hover:text-amber-600 transition-colors uppercase">الشروط والأحكام</a>
            <a href="#" className="hover:text-amber-600 transition-colors uppercase">سياسة الخصوصية</a>
          </div>
          <div className="flex flex-col items-center gap-3">
             <span className="opacity-50 font-medium text-[9px]">EXCLUSIVELY FOR</span>
             <span className="text-slate-900 font-black tracking-widest px-6 py-2.5 bg-slate-100 rounded-lg border border-slate-200 uppercase text-[10px]">URPAY SIGNATURE</span>
          </div>
          <p className="text-[9px] opacity-40 text-center">© 2024 URPAY Visa Signature Prestige Experience</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
