import BookingForm from "@/components/BookingForm"
import Navbar from "@/components/Navbar" // Import the Navbar component
import { Calendar, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white" dir="rtl">
      {/* Use the Navbar component */}
      <Navbar />
      {/* Page Header */}
      <div className="bg-emerald-700 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">حجز الحسينية</h1>
          <p className="text-xl">يرجى تعبئة النموذج التالي لحجز الحسينية للمناسبات</p>
        </div>
      </div>

      {/* Booking Form */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-md p-8 border border-emerald-100">
          <BookingForm />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-emerald-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-start space-x-3 space-x-reverse mb-4">
                <Image src="/logo.png" alt="شعار حسينية البنائين" width={50} height={50} className="rounded-full" />
                <div>
                  <h3 className="text-xl font-bold">حسينية البنائين</h3>
                  <p className="text-emerald-200 text-sm">المحرق - البحرين</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h4 className="font-semibold mb-4">الروابط السريعة</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-emerald-200 hover:text-white transition-colors">
                  الرئيسية
                </Link>
                <Link href="/board-members" className="block text-emerald-200 hover:text-white transition-colors">
                  مجلس الإدارة
                </Link>
                <Link href="/booking" className="block text-emerald-200 hover:text-white transition-colors">
                  حجز الحسينية
                </Link>
                <Link href="/pay" className="block text-emerald-200 hover:text-white transition-colors">
                  دفع الاشتراك
                </Link>
              </div>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-emerald-200">
                <p>المحرق، مملكة البحرين</p>
                <p dir="ltr">+973 XXXX XXXX</p>
                <p dir="ltr">info@albanaeen.bh</p>
              </div>
            </div>
          </div>

          <div className="border-t border-emerald-700 mt-8 pt-8 text-center">
            <p className="text-emerald-200">© 2024 حسينية البنائين - جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  )
}