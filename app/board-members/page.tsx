"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function BoardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showAllMembers, setShowAllMembers] = useState(false);
  const memberRefs = useRef<(HTMLElement | null)[]>([]);
  const allMembersRef = useRef<HTMLElement | null>(null);
  const sectionObserver = useRef<IntersectionObserver | null>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Board members data with enhanced details
  const boardMembers = [
    {
      name: "عبدالمنعم يوسف البناء",
      position: "رئيس مجلس الادارة",
      quote: "نعمل معاً لبناء مستقبل أفضل لحسينيتنا والمجتمع",
      achievements: ["إدارة المشاريع الاستراتيجية", "تطوير رؤية الحسينية", "تعزيز التواصل المجتمعي"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/naeem%20(1).png?updatedAt=1750277210754"
    },
    {
      name: "علي ياسين علي البناء",
      position: "نائب الرئيس للشؤون المالية والثقافية",
      quote: "الاستدامة المالية هي أساس استمرارية عطائنا",
      achievements: ["تحسين الكفاءة المالية", "تنظيم الفعاليات الثقافية", "إدارة صندوق التبرعات"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/a%20yaseen.png?updatedAt=1750277210721"
    },
    {
      name: "هاني إبراهيم ضيف البناء",
      position: "نائب الرئيس للشؤون الإدارية والإعلامية",
      quote: "نسعى لتقديم صورة مشرقة عن حسينيتنا للعالم",
      achievements: ["تطوير المنصات الإعلامية", "تحسين العمليات الإدارية", "تعزيز الحضور الرقمي"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/hani.png?updatedAt=1750277210713"
    },
    {
      name: "حسين حسن حسين البناء",
      position: "الأمين المالي وأمين السر",
      quote: "الشفافية والدقة هما أساس عملنا",
      achievements: ["تنظيم السجلات المالية", "توثيق اجتماعات المجلس", "إعداد التقارير السنوية"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/husein%20h.png?updatedAt=1750277210768"
    },
    {
      name: "عبدالله جاسم راشد باكرد",
      position: "رئيس لجنة الخدمات",
      quote: "نسعى لتقديم أفضل الخدمات لزوار الحسينية",
      achievements: ["تطوير خدمات الضيافة", "تحسين تجربة الزوار", "تنظيم الفعاليات الكبرى"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/burashid.png?updatedAt=1750277210702"
    },
    {
      name: "حسين فريد علي البناء",
      position: "رئيس لجنة الصيانة",
      quote: "الحفاظ على جمال وسلامة مرافق الحسينية مسؤوليتنا",
      achievements: ["تجديد البنية التحتية", "تطوير خطط الصيانة الدورية", "تحديث المرافق"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/fareed.png?updatedAt=1750277210695"
    },
    {
      name: "عباس ناجي حسين البناء",
      position: "رئيس لجنة التغيير وإدارة المشاريع",
      quote: "التطوير المستمر هو مفتاح النجاح",
      achievements: ["قيادة مشاريع التحول الرقمي", "تطوير المبادرات الجديدة", "تنفيذ خطط التطوير"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/abbas.png?updatedAt=1750277210747"
    },
    {
      name: "السيد محمد حيدر",
      position: "رئيس اللجنة الثقافية والاجتماعية",
      quote: "ثقافتنا وتراثنا هما محور هويتنا وتميزنا",
      achievements: ["تنظيم البرامج الثقافية", "تعزيز التواصل الاجتماعي", "إحياء المناسبات الدينية"],
      image: "https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/sayed.png?updatedAt=1750277211019"
    }
  ];

  // Epic intro animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    
    return () => clearTimeout(timer);
  }, []);

  // Parallax effect for hero section
  useEffect(() => {
    const handleParallax = () => {
      if (parallaxRef.current) {
        const scrollY = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.5}px)`;
      }
    };
    
    window.addEventListener('scroll', handleParallax);
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  // Scroll observer to trigger animations
  useEffect(() => {
    // Track scroll position for header styling
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Observer for sections
    sectionObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = memberRefs.current.findIndex(ref => ref === entry.target);
            if (index !== -1) {
              setActiveSection(index);
            }
            
            // Add animation class when in view
            entry.target.classList.add('in-view');
            
            // Show all members when last member is in view
            if (index === memberRefs.current.length - 1) {
              setShowAllMembers(true);
            }
          }
        });
      },
      { threshold: 0.2, rootMargin: "-10% 0px -10% 0px" }
    );
    
    // Observe all member sections
    memberRefs.current.forEach(ref => {
      if (ref) sectionObserver.current?.observe(ref);
    });
    
    // Observe the all members section
    if (allMembersRef.current) {
      sectionObserver.current?.observe(allMembersRef.current);
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      sectionObserver.current?.disconnect();
    };
  }, []);

  // Smooth scroll to a member
  const scrollToMember = (index: number) => {
    memberRefs.current[index]?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'center'
    });
  };

  return (
    <div className="relative bg-white" dir="rtl">
      {/* Use the Navbar component instead of the existing header */}
      <Navbar />
      {/* Hero Section with 3D Parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="absolute inset-0 z-0">
          <div ref={parallaxRef} className="absolute inset-0 will-change-transform opacity-50">
            <Image 
              src="https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/mhrezaa-KF4j74CrFyQ-unsplash.jpg?updatedAt=1750277865039" 
              alt="Islamic Architecture" 
              fill 
              className="object-cover scale-110"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 via-white/50 to-white/80 z-20"></div>
          
          {/* Abstract geometric patterns */}
          <div className="absolute inset-0 z-30">
            <svg className="w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <pattern id="pattern-circles" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
                <circle id="pattern-circle" cx="10" cy="10" r="1.6257413380501518" fill="none" stroke="#10b981" strokeWidth="1"></circle>
              </pattern>
              <rect id="rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
            </svg>
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-30 text-center">
          <div className="mb-8 epic-entrance-symbol">
            <div className="relative w-40 h-40 mx-auto">
              <Image
                src="https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/okkk-removebg-preview.png?updatedAt=1750278772024"
                alt="شعار حسينية البنائين"
                fill
                className="object-contain"
              />
            </div>
          </div>

          <div className="epic-entrance-1">
            <h1 className="text-5xl md:text-7xl font-bold text-emerald-950 mb-6 leading-tight">
              <span className="inline-block arabic-title">مجلس إدارة</span>
              <br/>
              <span className="inline-block bg-gradient-to-r from-emerald-600 to-emerald-800 text-transparent bg-clip-text arabic-title">حسينية البنائين</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-emerald-900/80 max-w-3xl mx-auto mb-12 leading-relaxed">
              نخبة من الكفاءات تعمل بتفانٍ لخدمة الحسينية والمجتمع، نحو مستقبل أفضل
              </p>
            </div>
            
          <div className="epic-entrance-2">
            <div className="flex flex-wrap justify-center gap-3 mb-16 member-nav-buttons">
              {boardMembers.map((member, index) => (
                <button
                  key={index}
                  onClick={() => scrollToMember(index)}
                  className={`px-5 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 relative overflow-hidden group ${
                    activeSection === index
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                      : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 backdrop-blur-sm'
                  }`}
                >
                  <span className="relative z-10">{member.position}</span>
                  {activeSection === index && (
                    <span className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-emerald-500 z-0"></span>
                  )}
                </button>
              ))}
            </div>

            <div className="inline-block animate-float">
              <button onClick={() => scrollToMember(0)} className="group">
                <div className="bg-emerald-100 backdrop-blur-sm rounded-full p-4 transition-all duration-300 group-hover:bg-emerald-200">
                  <ChevronDown className="h-6 w-6 text-emerald-700" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Board Members Showcase */}
      <div className="relative bg-gradient-to-b from-white to-emerald-100">
        {boardMembers.map((member, index) => (
          <section
            key={index}
            ref={el => memberRefs.current[index] = el}
            className="min-h-screen flex items-center py-20 section-entrance"
          >
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-12 gap-16 items-center relative">
                {/* Member number decorative element */}
                <div className={`absolute -top-16 ${index % 2 === 0 ? 'left-0' : 'right-0'} opacity-10 select-none pointer-events-none z-0`}>
                  <span className="text-[200px] font-bold text-emerald-700 leading-none">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
          </div>

                {/* Member image column */}
                <div className={`lg:col-span-5 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative member-image-wrapper">
                    {/* Decorative elements */}
                    <div className="absolute -top-6 -right-6 w-12 h-12 border-2 border-emerald-500/50 rounded-lg"></div>
                    <div className="absolute -bottom-6 -left-6 w-12 h-12 border-2 border-emerald-500/50 rounded-lg"></div>
                    <div className="absolute inset-12 -z-10 bg-gradient-to-br from-emerald-600/20 to-emerald-700/20 blur-2xl rounded-full"></div>
                    
                    {/* Member image with parallax effect */}
                    <div className="aspect-[4/5] relative rounded-xl overflow-hidden group shadow-xl">
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 to-transparent opacity-60 z-10"></div>
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      
                      {/* Position badge */}
                      <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md border border-emerald-500/20 px-4 py-3 rounded-lg z-20">
                        <p className="text-emerald-700 text-center font-medium">{member.position}</p>
        </div>

                      {/* Number badge */}
                      <div className={`absolute top-6 ${index % 2 === 0 ? 'right-6' : 'left-6'} flex items-center justify-center z-20`}>
                        <div className="w-12 h-12 rounded-lg bg-white/80 backdrop-blur-sm border border-emerald-500/20 flex items-center justify-center text-emerald-700 text-lg font-bold">
                          {index + 1}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Member details column */}
                <div className={`lg:col-span-7 member-content z-10 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-emerald-200">
                    <div className="flex flex-col items-center text-center mb-6">
                      <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mb-6"></div>
                      <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
                          {member.name}
                        </h2>
                      <div className="inline-flex items-center justify-center bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-full">
                        <p className="font-medium">{member.position}</p>
                      </div>
                    </div>

                    <div className="flex justify-center gap-4 pt-4">
                      <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors shadow-lg shadow-emerald-600/30 flex items-center space-x-2 space-x-reverse group">
                        <span>عرض الملف الشخصي</span>
                        <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                      
                      <button className="px-6 py-3 bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300 rounded-lg transition-colors shadow-sm">
                        التواصل المباشر
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* All Members Grid Showcase */}
      <section 
        ref={el => allMembersRef.current = el}
        className="py-10 pb-0 bg-gradient-to-b from-emerald-100 to-white section-entrance"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 all-members-title">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-transparent bg-clip-text arabic-title">
                أعضاء مجلس الإدارة
              </span>
            </h2>
            <p className="text-emerald-700/90 max-w-3xl mx-auto text-lg">
              يشكل هؤلاء الأعضاء فريقاً متكاملاً يعمل بروح الجماعة لتحقيق رؤية الحسينية وأهدافها
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 all-members-grid">
            {boardMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg transform hover:-translate-y-2 transition-all duration-300 member-card"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 to-transparent opacity-70"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-emerald-100 text-sm">{member.position}</p>
                  </div>
                  
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-emerald-700 text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                
                <div className="p-4 border-t border-emerald-100">
                  <p className="text-emerald-700 text-sm line-clamp-2 italic mb-3">{member.quote}</p>
                  
                  <button className="w-full py-2 mt-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition-colors text-sm font-medium">
                    عرض التفاصيل
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 pt-16 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-start space-x-4 space-x-reverse mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 p-0.5 backdrop-blur-sm">
                  <div className="w-full h-full rounded-full bg-emerald-950/50 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white/90"></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">حسينية البنائين</h3>
                  <p className="text-emerald-200 text-sm">المحرق - البحرين</p>
                </div>
              </div>
             
            </div>
            
            <div className="text-center">
              <h4 className="font-bold text-lg text-white mb-6">روابط سريعة</h4>
              <div className="space-y-3">
                {["الرئيسية", "عن الحسينية", "مجلس الإدارة", "حجز الحسينية", "دفع الاشتراك"].map((item, index) => (
                  <div key={index} className="hover:translate-x-2 transition-transform duration-300">
                    <Link href={index === 0 ? "/" : `/${item.replace(" ", "-").toLowerCase()}`} className="text-emerald-100/80 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-bold text-lg text-white mb-6">تواصل معنا</h4>
              <div className="space-y-4 text-emerald-100/80">
                <p className="flex items-center justify-center md:justify-start space-x-3 space-x-reverse">
                  <svg className="w-5 h-5 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span>فريج البنائين، المحرق، مملكة البحرين</span>
                </p>
                <p className="flex items-center justify-center md:justify-start space-x-3 space-x-reverse">
                  <svg className="w-5 h-5 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M3 8l7.89 5.26a2 2 0 012.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span dir="ltr">info@albanaeen.bh</span>
                </p>
                <p className="flex items-center justify-center md:justify-start space-x-3 space-x-reverse">
                  <svg className="w-5 h-5 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span dir="ltr">+973 XXXX XXXX</span>
                </p>
              </div>
              
              <div className="flex items-center space-x-4 space-x-reverse mt-6 justify-center md:justify-start">
                <a href="#" className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center hover:bg-emerald-700 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center hover:bg-emerald-700 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.045-1.064.218-1.791.465-2.427a4.902 4.902 0 01-1.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.353.137.882.3 1.857.344 1.023-.047 1.351-.058 3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center hover:bg-emerald-700 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-emerald-800 pt-8 text-center">
            <p className="text-emerald-300/70">© 2024 حسينية البنائين - جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>

      {/* Custom Styles for Epic Animations */}
      <style jsx global>{`
        /* Font settings */
        .arabic-title {
          font-family: 'Traditional Arabic', 'Amiri', serif;
}

        /* Animations */
        @keyframes spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-opacity {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 3s linear infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-opacity {
          animation: pulse-opacity 2s ease-in-out infinite;
        }
        
        /* Hero entrance animations */
        .epic-entrance-symbol {
          opacity: 0;
          animation: symbolEntrance 2s cubic-bezier(0.17, 0.84, 0.44, 1) forwards;
          animation-delay: 0.5s;
        }
        
        .epic-entrance-1 {
          opacity: 0;
          animation: textEntrance 1.5s cubic-bezier(0.17, 0.84, 0.44, 1) forwards;
          animation-delay: 1s;
        }
        
        .epic-entrance-2 {
          opacity: 0;
          animation: textEntrance 1.5s cubic-bezier(0.17, 0.84, 0.44, 1) forwards;
          animation-delay: 1.5s;
        }
        
        @keyframes symbolEntrance {
          0% {
            opacity: 0;
            transform: scale(0.7);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes textEntrance {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Button hover effects */
        .member-nav-buttons button {
          transition: all 0.3s ease;
        }
        
        .member-nav-buttons button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(16, 185, 129, 0.2);
        }
        
        /* Member card animations */
        .section-entrance {
          opacity: 0;
          transition: opacity 0.8s ease-out;
        }
        
        .section-entrance.in-view {
          opacity: 1;
        }
        
        .member-image-wrapper {
          opacity: 0;
          transform: translateY(40px);
          transition: all 1.2s cubic-bezier(0.17, 0.84, 0.44, 1) 0.2s;
        }
        
        .member-content {
          opacity: 0;
          transform: translateY(40px);
          transition: all 1.2s cubic-bezier(0.17, 0.84, 0.44, 1) 0.5s;
        }
        
        .in-view .member-image-wrapper,
        .in-view .member-content {
          opacity: 1;
          transform: translateY(0);
        }
        
        /* All members grid animations */
        .all-members-title {
          opacity: 0;
          transform: translateY(30px);
          transition: all 1s ease-out 0.2s;
        }
        
        .in-view .all-members-title {
          opacity: 1;
          transform: translateY(0);
        }
        
        .member-card {
          opacity: 0;
          transform: translateY(30px);
        }
        
        .in-view .member-card {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.8s cubic-bezier(0.17, 0.84, 0.44, 1);
        }
        
        .all-members-3d {
          opacity: 0;
          transform: translateY(50px);
          transition: all 1.5s cubic-bezier(0.17, 0.84, 0.44, 1) 0.8s;
        }
        
        .in-view .all-members-3d {
          opacity: 1;
          transform: translateY(0);
        }
        
        .scale-up-animation {
          animation: scaleUp 1.5s ease-out 0.5s forwards;
          opacity: 0;
          transform: scale(0.8);
        }
        
        @keyframes scaleUp {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        /* CTA card animation */
        .cta-card {
          opacity: 0;
          transform: translateY(30px);
          transition: all 1s cubic-bezier(0.17, 0.84, 0.44, 1) 0.3s;
        }
        
        .in-view .cta-card {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}
