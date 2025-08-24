"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation"; // Add this import

export default function Navbar() {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname(); // Get the current path

  useEffect(() => {
    setIsLoaded(true);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Define nav items with their proper URLs
  const navItems = [
    { name: "الرئيسية", path: "/" },
    { name: "عن الحسينية", path: "/"},
    { name: "مجلس الإدارة", path: "/board-members" }, // Updated path for this item
    { name: "دفع الاشتراك", path: "/pay" }
  ];

  return (
    <div className={`bg-white shadow-lg border-b-2 border-emerald-600 sticky top-0 z-40 transition-all duration-500 ${scrollY > 50 ? 'py-2' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className={`flex items-center space-x-4 space-x-reverse transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <div className="relative w-16 h-16 rounded-full overflow-hidden">
              <Image
                src="https://ik.imagekit.io/upd8xtxz1/iloveimg-compressed/okkk-removebg-preview.png?updatedAt=1750278772024"
                alt="شعار حسينية البنائين" 
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-emerald-800">حسينية البنائين</h1>
              <p className="text-sm text-gray-600">المحرق - البحرين</p>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-emerald-700 bg-emerald-50 hover:bg-emerald-100 p-2 rounded-full transition-colors duration-300"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            {navItems.map((item, index) => (
              <div
                key={index}
                className={`hover:-translate-y-1 transition-all duration-500 delay-${index * 100} ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}
              >
                <Link
                  href={item.path}
                  className={`${
                    pathname === item.path
                      ? "text-emerald-700 border-b-2 border-emerald-600 pb-1"
                      : "text-gray-700 hover:text-emerald-700"
                  } font-semibold transition-colors`}
                >
                  {item.name}
                </Link>
              </div>
            ))}
            <div className={`transition-all duration-500 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
              <Link
                href="/booking"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-all hover:scale-105 active:scale-95 font-semibold"
              >
                حجز الحسينية
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`bg-white/95 backdrop-blur-md shadow-lg overflow-hidden transition-all duration-500 ${isMenuOpen ? 'max-h-64' : 'max-h-0'}`}>
        <div className="px-4 py-2 space-y-2">
          {[...navItems, { name: "حجز الحسينية", path: "/booking" }].map((item, index) => (
            <Link
              key={index}
              href={item.path}
              className={`block py-2 ${
                pathname === item.path
                  ? "text-emerald-700 font-bold" 
                  : "text-emerald-900/80 hover:text-emerald-600"
              } transition-colors`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}