"use client";

import { Button } from "@/components/ui/button";
import { Calendar, Users, ChevronDown, MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  // State for animations and scroll tracking
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  // Password protection
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  // Handle password validation
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "66339939") {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  // Refs for sections
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Initialize animation states
  useEffect(() => {
    if (!isAuthenticated) return;

    // Show page after initial delay
    const timer = setTimeout(() => {
    setIsLoaded(true);
    }, 1500);

    // Track scroll position
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Setup intersection observer for section animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Add animation class when section is in view
            entry.target.classList.add('in-view');

            // Update active section
            const index = sectionRefs.current.findIndex(ref => ref === entry.target);
            if (index !== -1) {
              setActiveSection(index);
            }
          }
        });
      },
      { threshold: 0.15, rootMargin: "-10% 0px -10% 0px" }
    );

    // Observe all sections
    sectionRefs.current.forEach(ref => {
      if (ref) observerRef.current?.observe(ref);
    });

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
      observerRef.current?.disconnect();
    };
  }, [isAuthenticated]);

  // Add section to refs
  const addToSectionRefs = (el: HTMLElement | null, index: number) => {
    sectionRefs.current[index] = el;
  };

  // Password Protection UI
  if (!isAuthenticated) {
    return (
    <div className="min-h-screen bg-white" dir="rtl">
        {/* Navbar is still visible */}
      <Navbar />

        <div className="container mx-auto px-4 h-[80vh] flex items-center justify-center">
          <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-emerald-100">
            <div className="text-center mb-6">
              <div className="relative w-24 h-24 mx-auto mb-4">
              <Image
                src="https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/okkk-removebg-preview.png?updatedAt=1750278772024" 
                  alt="شعار فريج البنائين"
                fill 
                  className="object-contain"
              />
            </div>
              <h2 className="text-2xl font-bold text-emerald-800">فريج البنائين</h2>
              <p className="text-gray-600 mt-2">هذه الصفحة محمية، يرجى إدخال كلمة المرور للوصول</p>
            </div>

            <form onSubmit={handlePasswordSubmit}>
              <div className="mb-4">
                  <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${error ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                  placeholder="أدخل كلمة المرور"
                  required
                  />
                {error && <p className="mt-2 text-sm text-red-600">كلمة المرور غير صحيحة</p>}
                </div>
              <Button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg transition-colors"
              >
                دخول
              </Button>
            </form>
          </div>
        </div>
      </div>
  );
}

  // Original page content if authenticated
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Epic Preloader with Islamic Pattern Animation */}
      {!isLoaded && (
        <div className="fixed inset-0 bg-emerald-950 z-50 flex items-center justify-center">
          {/* Preloader content... */}
        </div>
      )}

      {/* Navbar */}
      <Navbar />

      {/* EPIC Hero Section with Parallax Effect */}
      <section
        ref={el => addToSectionRefs(el, 0)}
        className="relative min-h-screen flex items-center justify-center overflow-hidden section-animation"
            >
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translateY(${scrollY * 0.4}px)`,
              transition: 'transform 0.1s cubic-bezier(0.33, 1, 0.68, 1)'
            }}
          >
              <Image
              src="https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop"
              alt="مدينة المحرق التاريخية"
                fill
              className="object-cover scale-110"
              priority
              />
              </div>

          {/* Gradient overlay with subtle animation */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-emerald-900/60 to-emerald-950/90"></div>

          {/* Islamic Geometric Pattern Overlay */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <pattern id="pattern-circles" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
                <circle id="pattern-circle" cx="10" cy="10" r="1.6257413380501518" fill="none" stroke="#10b981" strokeWidth="1"></circle>
              </pattern>
              <rect id="rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
            </svg>
              </div>
            </div>

        {/* Hero Content with Staggered Animations */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-5xl mx-auto">
            <div className="hero-emblem-animation mb-8">
              <div className="relative w-48 h-48 mx-auto">
              <Image
                src="https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/okkk-removebg-preview.png?updatedAt=1750278772024" 
                  alt="شعار فريج البنائين"
                fill 
                  className="object-contain drop-shadow-2xl"
              />
            </div>
            </div>

            <h1 className="hero-title-animation text-7xl md:text-9xl font-extrabold text-white mb-6 tracking-tight leading-none">
              <span className="inline-block">فريج</span>
              <span className="inline-block bg-gradient-to-r from-emerald-300 to-emerald-500 text-transparent bg-clip-text mr-4">البنائين</span>
            </h1>

            <div className="hero-line-animation w-32 h-1 bg-emerald-500 mx-auto mb-8"></div>

            <p className="hero-subtitle-animation text-xl md:text-2xl text-emerald-100 max-w-3xl mx-auto leading-relaxed mb-12">
              موطن الحرفة العريقة وذاكرة الحجر في قلب المحرق التاريخية
            </p>

            <div className="hero-button-animation">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white text-lg px-8 py-6 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-emerald-900/30">
                اكتشف تراث فريج البنائين
              </Button>
                  </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-10 h-16 rounded-full border-2 border-white flex items-start justify-center pt-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        </div>
              </div>
        </div>
      </section>

      {/* Historical Introduction Section */}
      <section
        ref={el => addToSectionRefs(el, 1)}
        className="py-32 relative overflow-hidden section-animation"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100 rounded-full opacity-20 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-200 rounded-full opacity-20 -translate-x-1/3 translate-y-1/3"></div>

        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-5xl font-bold text-emerald-950 mb-8 inline-block relative fade-up-animation">
                فرجان المحرق: ذاكرة البحرين الحيّة
                <span className="absolute -bottom-4 left-0 right-0 mx-auto w-24 h-1 bg-emerald-500 line-reveal-animation"></span>
              </h2>

              <p className="text-xl text-gray-700 leading-relaxed fade-up-animation animation-delay-200">
                تُعد المحرق من أعرق المدن في مملكة البحرين، وتمتاز بكونها حاضنة للتراث البحريني الأصيل،
                إذ تحتفظ في قلبها بشبكة من "الفرجان" (الأحياء الشعبية) التي شكّلت النسيج الاجتماعي والثقافي للمدينة لعقود طويلة
                وقد عُرفت هذه الفرجان بترابط سكانها، وتقاليدها العريقة، ومجالسها المفتوحة، وحرفها التي ارتبطت بالبحر والتجارة والبناء والفنون.
              </p>
        </div>
              </div>
            </div>
      </section>
            
      {/* Neighborhoods Grid Section */}
      <section
        ref={el => addToSectionRefs(el, 2)}
        className="py-24 bg-emerald-50 relative overflow-hidden section-animation"
      >
        {/* Pattern Background */}
        <div className="absolute inset-0 bg-repeat opacity-5">
          <svg className="w-20 h-20" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M50,0 L100,50 L50,100 L0,50 Z" fill="#10b981"/>
          </svg>
              </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold text-center text-emerald-800 mb-16 fade-up-animation">فرجان المحرق التاريخية</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {[
                "فريج الشيوخ", "فريج البنائين", "فريج البنعلي", "فريج الجلاهمة",
                "فريج الحاله", "فريج المعاودة", "فريج الزيانية", "فريج المهزع",
                "فريج الصاغة", "فريج المحميد", "فريج بن هندي", "فريج ستيشن",
                "فريج الحياك", "فريج العمامرة", "فريج بن خاطر", "فريج البوخميس",
                "فريج القصاصيب", "فريج بن شده", "فريح المري"
              ].map((name, index) => (
                <div
                  key={index}
                  className={`group p-5 rounded-xl text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-lg cursor-pointer
                    ${name === "فريج البنائين"
                      ? "bg-emerald-600 text-white font-bold shadow-md"
                      : "bg-white text-gray-700 hover:bg-emerald-100"
                    }
                    fade-up-animation`}
                  style={{ animationDelay: `${(index % 10) * 0.1}s` }}
                >
                  <div className="relative overflow-hidden">
                    <span className="relative z-10 block py-2">{name}</span>
                    <span className={`absolute bottom-0 left-0 h-0.5 w-0 bg-emerald-500 group-hover:w-full transition-all duration-300 ${name === "فريج البنائين" ? "bg-white" : ""}`}></span>
          </div>
    </div>
              ))}
        </div>
      </div>
      </div>
      </section>

      {/* Al-Banaeen Neighborhood Section */}
      <section
        ref={el => addToSectionRefs(el, 3)}
        className="py-32 relative overflow-hidden section-animation"
      >
        {/* Background Pattern */}
        <div className="absolute left-0 top-0 w-full h-full z-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1512632578888-169bbbc64f33?q=80&w=2070&auto=format&fit=crop"
            alt="زخارف إسلامية"
            fill
            className="object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-16 text-center">
            <h2 className="text-5xl font-bold text-emerald-800 mb-6 inline-block relative fade-up-animation">
              فريج البنائين: فخر الحرفة وذاكرة الحجر
              <span className="absolute -bottom-4 left-0 right-0 mx-auto w-32 h-1 bg-emerald-500 line-reveal-animation"></span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="fade-right-animation">
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                فريج البنائين هو أحد أبرز الفرَجان التاريخية في قلب مدينة المحرق. وسُمِّي بهذا الاسم نسبةً إلى الحرفة التي اشتهر بها سكانه،
                حيث كان يقطنه عدد كبير من البنّائين المهرة الذين لعبوا دورًا محوريًا في تشكيل الهوية المعمارية للبحرين،
                وخاصة الطراز البحريني التقليدي الذي يمتاز بالبساطة والتهوية الطبيعية والزخارف الجصية.
              </p>
              <h3 className="text-2xl font-bold text-emerald-700 mb-6">ما يميز فريج البنائين:</h3>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-8 border-white fade-left-animation hover:scale-105 transition-transform duration-700">
              <Image
                src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop"
                alt="مباني تراثية في البحرين"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 to-transparent opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section
        ref={el => addToSectionRefs(el, 4)}
        className="py-24 bg-gradient-to-b from-white to-emerald-50 relative overflow-hidden section-animation"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="feature-card bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
              <div className="bg-emerald-100 p-5 rounded-full inline-block mb-6 group-hover:bg-emerald-200 transition-colors">
                <Clock className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">حرفة البناء التقليدي</h3>
              <p className="text-gray-700 leading-relaxed">
                كانت مهنة البناء في الماضي تُمارَس يدويًا، ويستخدم البناؤون مواد مثل الحجر الجيري والجص وخشب الساج، ويبدعون في تصميم الأقواس والنقوش والزخارف الجصية.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
              <div className="bg-emerald-100 p-5 rounded-full inline-block mb-6 group-hover:bg-emerald-200 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">الطابع المعماري</h3>
              <p className="text-gray-700 leading-relaxed">
                تزدهر مملكة البحرين بقصورها ومساجدها وحسينياتها وبيوتها التراثية بالفن والزخرفة العمارية والتي شيدها أهالي (البنائين) كما يضم الفريج عددًا من البيوت التراثية ذات الطابع البحريني الأصيل، بعضها ما زال قائمًا.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
              <div className="bg-emerald-100 p-5 rounded-full inline-block mb-6 group-hover:bg-emerald-200 transition-colors">
                <Users className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">الروابط الاجتماعية</h3>
              <p className="text-gray-700 leading-relaxed">
                اشتهر الفريج بأهله المتعاونين، حيث كان العمل الجماعي والمساعدة المتبادلة من سماته، خاصة في مناسبات البناء والترميم ومساعدة الآخرين أو الأفراح والأتراح وإقامة المناسبات الدينية والاجتماعية المختلفة.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="feature-card bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
              <div className="bg-emerald-100 p-5 rounded-full inline-block mb-6 group-hover:bg-emerald-200 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">المجالس الشعبية</h3>
              <p className="text-gray-700 leading-relaxed">
                كما في بقية فرجان المحرق، كان لفريج البنائين مجالسه الخاصة التي تُعقد فيها اللقاءات اليومية، والنقاشات المجتمعية، وتُتداول فيها الأخبار والحكايات.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Preservation Section */}
      <section
        ref={el => addToSectionRefs(el, 5)}
        className="py-32 relative overflow-hidden section-animation"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1575841369743-82e358d39e6e?q=80&w=2070&auto=format&fit=crop"
            alt="العمارة البحرينية"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-900/80 to-emerald-900/70"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 fade-up-animation">
            اليوم: بين الماضي والحفاظ على التراث
          </h2>

          <p className="text-xl text-emerald-100 max-w-4xl mx-auto leading-relaxed mb-12 fade-up-animation animation-delay-200">
            يُعتبر فريج البنائين اليوم جزءًا مهمًا من التراث المعماري والإنساني لمدينة المحرق، وتُبذل جهود من قبل الجهات الثقافية مثل "مركز الشيخ إبراهيم بن محمد آل خليفة للثقافة والبحوث" و"هيئة البحرين للثقافة والآثار" للحفاظ على هوية هذه الفرَجان، من خلال ترميم البيوت التاريخية وتحويل بعضها إلى مراكز ثقافية ومتاحف
          </p>

          <div className="fade-up-animation animation-delay-400">
            <Button size="lg" className="bg-white text-emerald-800 hover:bg-emerald-100 text-lg px-8 py-6 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg">
              <span className="ml-2">اكتشف المزيد عن تراث الفريج</span>
              <ExternalLink className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section
        ref={el => addToSectionRefs(el, 6)}
        className="py-32 bg-white section-animation"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-emerald-800 mb-16 fade-up-animation">
            لمحات من تراث فريج البنائين
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative h-[500px] overflow-hidden rounded-3xl group gallery-item-animation">
              <Image
                src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=2080&auto=format&fit=crop"
                alt="تراث البحرين"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-10 right-10 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <h3 className="text-2xl font-bold mb-2">البيوت التراثية</h3>
                <p className="text-lg">عراقة التصميم وأصالة البناء</p>
              </div>
            </div>

            <div className="relative h-[500px] overflow-hidden rounded-3xl group gallery-item-animation animation-delay-200">
              <Image
                src="https://images.unsplash.com/photo-1563871477532-22da8ace3be9?q=80&w=1887&auto=format&fit=crop"
                alt="مجلس تقليدي"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-10 right-10 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <h3 className="text-2xl font-bold mb-2">المجالس التقليدية</h3>
                <p className="text-lg">مكان للتجمع وتبادل الأحاديث</p>
              </div>
            </div>

            <div className="relative h-[400px] overflow-hidden rounded-3xl group gallery-item-animation animation-delay-400">
              <Image
                src="https://images.unsplash.com/photo-1618615304421-1663726eab17?q=80&w=1887&auto=format&fit=crop"
                alt="زخارف إسلامية"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-10 right-10 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <h3 className="text-2xl font-bold mb-2">الزخارف الإسلامية</h3>
                <p className="text-lg">فن وإبداع في التصميم</p>
              </div>
            </div>

            <div className="md:col-span-2 relative h-[400px] overflow-hidden rounded-3xl group gallery-item-animation animation-delay-600">
              <Image
                src="https://images.unsplash.com/photo-1583889659622-9e486a658e3d?q=80&w=2070&auto=format&fit=crop"
                alt="أزقة المحرق"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-10 right-10 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <h3 className="text-2xl font-bold mb-2">أزقة المحرق</h3>
                <p className="text-lg">شوارع ضيقة تحكي قصص الماضي</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={el => addToSectionRefs(el, 7)}
        className="py-32 bg-gradient-to-b from-white to-emerald-50 relative overflow-hidden section-animation"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-32 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}></div>
        
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="bg-white rounded-3xl p-16 shadow-2xl border border-emerald-100 hover:border-emerald-200 transition-colors fade-up-animation">
            <div className="inline-block mb-8">
              <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
                <Image
                  src="https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/okkk-removebg-preview.png?updatedAt=1750278772024"
                  alt="شعار فريج البنائين"
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </div>
            </div>
            
            <h2 className="text-4xl font-bold text-emerald-800 mb-6 fade-up-animation animation-delay-200">
              انضم إلينا لاستكشاف تراث فريج البنائين
            </h2>
            
            <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed fade-up-animation animation-delay-300">
              نحن نعمل على توثيق وإحياء تراث فريج البنائين العريق، والحفاظ على هويته المعمارية والاجتماعية للأجيال القادمة
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center fade-up-animation animation-delay-400">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-8 py-6 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg">
                <Calendar className="ml-2 h-6 w-6" />
                احجز زيارة للفريج
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 text-lg px-8 py-6 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Mail className="ml-2 h-6 w-6" />
                تواصل معنا
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-white pt-24 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-16 mb-16">
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-start space-x-4 space-x-reverse mb-6">
                <div className="w-12 h-12 bg-emerald-800/50 rounded-full p-1">
                  <div className="w-full h-full rounded-full bg-emerald-700/50 flex items-center justify-center">
                    <Image
                      src="https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/okkk-removebg-preview.png?updatedAt=1750278772024"
                      alt="شعار فريج البنائين"
                      width={30}
                      height={30}
                      className="object-contain"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">فريج البنائين</h3>
                  <p className="text-emerald-300 text-sm">المحرق - البحرين</p>
                </div>
              </div>
              
              <p className="text-emerald-200/80 mt-4 leading-relaxed">
                منارة ثقافية تاريخية تحكي قصة البناء والعمارة في البحرين، ومركز إشعاع حضاري في قلب المحرق.
              </p>
              
              <div className="mt-8 flex items-center justify-center md:justify-start space-x-4 space-x-reverse">
                {["facebook", "twitter", "instagram", "youtube"].map((social, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="w-10 h-10 rounded-full bg-emerald-800/50 flex items-center justify-center hover:bg-emerald-700 transition-colors"
                  >
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-emerald-400"></div>
                  </a>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h4 className="text-xl font-semibold mb-8">روابط سريعة</h4>
              <div className="space-y-4">
                {["الرئيسية", "عن الفريج", "الأنشطة والفعاليات", "معرض الصور", "التراث المعماري", "المجالس الشعبية", "اتصل بنا"].map((item, index) => (
                  <div key={index} className="hover:translate-x-2 transition-transform duration-300">
                    <Link href="#" className="block text-emerald-200 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <h4 className="text-xl font-semibold mb-8">تواصل معنا</h4>
              <div className="space-y-5 text-emerald-200">
                <div className="flex items-center justify-center md:justify-start space-x-4 space-x-reverse hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-emerald-800/50 p-3 rounded-full">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <p>فريج البنائين، المحرق، مملكة البحرين</p>
                </div>
                
                <div className="flex items-center justify-center md:justify-start space-x-4 space-x-reverse hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-emerald-800/50 p-3 rounded-full">
                    <Phone className="h-5 w-5" />
                  </div>
                  <p dir="ltr">+973 XXXX XXXX</p>
                </div>
                
                <div className="flex items-center justify-center md:justify-start space-x-4 space-x-reverse hover:translate-x-2 transition-transform duration-300">
                  <div className="bg-emerald-800/50 p-3 rounded-full">
                    <Mail className="h-5 w-5" />
                  </div>
                  <p dir="ltr">info@fareejalbanaeen.bh</p>
                </div>
              </div>
              
              <div className="mt-10 bg-emerald-900/50 p-6 rounded-xl border border-emerald-800/50 hover:border-emerald-700/50 transition-colors">
                <h5 className="font-semibold mb-3 text-white">اشترك في نشرتنا الإخبارية</h5>
                <div className="flex mt-4">
                  <input
                    type="email"
                    placeholder="بريدك الإلكتروني"
                    className="px-4 py-3 rounded-r-md w-full text-gray-800 border-y border-r border-gray-300 outline-none focus:ring-2 focus:ring-emerald-500"
                    dir="rtl"
                  />
                  <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-l-md transition-colors">
                    اشتراك
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-emerald-800/50 mt-16 pt-10 text-center">
            <p className="text-emerald-300/70">© 2024 فريج البنائين - جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>

      {/* Add CSS animations */}
      <style jsx global>{`
        /* Import Cairo font */
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap');
        
        html, body {
          font-family: 'Cairo', sans-serif;
        }
        
        /* Animation Keyframes */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes lineReveal {
          from {
            transform: scaleX(0);
            transform-origin: center;
          }
          to {
            transform: scaleX(1);
            transform-origin: center;
          }
        }
        
        @keyframes heroEmblemEntrance {
          0% {
            opacity: 0;
            transform: scale(0.7) rotate(-10deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        
        @keyframes heroTitleEntrance {
          0% {
            opacity: 0;
            transform: translateY(60px);
            letter-spacing: -5px;
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            letter-spacing: normal;
          }
        }
        
        @keyframes heroLineEntrance {
          0% {
            opacity: 0;
            transform: scaleX(0);
          }
          100% {
            opacity: 1;
            transform: scaleX(1);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }
        
        /* Apply animations to elements */
        .section-animation {
          opacity: 0;
          transition: opacity 1s ease-out;
        }
        
        .section-animation.in-view {
          opacity: 1;
        }
        
        .fade-up-animation {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 1s ease-out, transform 1s ease-out;
        }
        
        .in-view .fade-up-animation {
          opacity: 1;
          transform: translateY(0);
        }
        
        .fade-right-animation {
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 1s ease-out, transform 1s ease-out;
        }
        
        .in-view .fade-right-animation {
          opacity: 1;
          transform: translateX(0);
        }
        
        .fade-left-animation {
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 1s ease-out, transform 1s ease-out;
        }
        
        .in-view .fade-left-animation {
          opacity: 1;
          transform: translateX(0);
        }
        
        .line-reveal-animation {
          transform: scaleX(0);
          transition: transform 1.2s ease-out 0.2s;
          transform-origin: center;
        }
        
        .in-view .line-reveal-animation {
          transform: scaleX(1);
        }
        
        /* Feature cards staggered animation */
        .feature-card {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        
        .in-view .feature-card:nth-child(1) {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.1s;
        }
        
        .in-view .feature-card:nth-child(2) {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.3s;
        }
        
        .in-view .feature-card:nth-child(3) {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.5s;
        }
        
        .in-view .feature-card:nth-child(4) {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.7s;
        }
        
        /* Gallery items staggered animation */
        .gallery-item-animation {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 1s ease-out, transform 1s ease-out;
        }
        
        .in-view .gallery-item-animation {
          opacity: 1;
          transform: translateY(0);
        }
        
        .animation-delay-200 {
          transition-delay: 0.2s;
        }
        
        .animation-delay-300 {
          transition-delay: 0.3s;
        }
        
        .animation-delay-400 {
          transition-delay: 0.4s;
        }
        
        .animation-delay-500 {
          transition-delay: 0.5s;
        }
        
        .animation-delay-600 {
          transition-delay: 0.6s;
        }
        
        /* Hero specific animations */
        .hero-emblem-animation {
          animation: heroEmblemEntrance 1.5s cubic-bezier(0.17, 0.84, 0.44, 1) forwards;
          opacity: 0;
        }
        
        .hero-title-animation {
          animation: heroTitleEntrance 1.2s cubic-bezier(0.17, 0.84, 0.44, 1) 0.3s forwards;
          opacity: 0;
        }
        
        .hero-line-animation {
          animation: heroLineEntrance 1.5s cubic-bezier(0.17, 0.84, 0.44, 1) 0.8s forwards;
          opacity: 0;
          transform-origin: center;
        }
        
        .hero-subtitle-animation {
          animation: fadeInUp 1s ease-out 1s forwards;
          opacity: 0;
        }
        
        .hero-button-animation {
          animation: fadeInUp 1s ease-out 1.3s forwards;
          opacity: 0;
        }
        
        /* Preloader animations */
        .pulse-animation {
          animation: pulse 2s infinite;
        }
        
        .fade-in-animation {
          animation: fadeIn 1s ease-out 0.5s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
