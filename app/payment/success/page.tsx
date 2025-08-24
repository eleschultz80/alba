import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Download, Home } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white shadow-lg border-b-2 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Image src="/logo.png" alt="شعار حسينية البنائين" width={60} height={60} className="rounded-full" />
              <div>
                <h1 className="text-2xl font-bold text-emerald-800">حسينية البنائين</h1>
                <p className="text-sm text-gray-600">المحرق - البحرين</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Success Message */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-emerald-600" />
            </div>
            <h1 className="text-4xl font-bold text-emerald-800 mb-4">تم الدفع بنجاح!</h1>
            <p className="text-lg text-gray-600">شكراً لك على دفع الاشتراك السنوي. تم تسجيل دفعتك بنجاح.</p>
          </div>

          <Card className="border-emerald-200 mb-8">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-emerald-800">تفاصيل الدفعة</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">نوع الاشتراك:</span>
                  <span className="text-emerald-700 font-bold">اشتراك سنوي</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">المبلغ المدفوع:</span>
                  <span className="text-emerald-700 font-bold">100 د.ب</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">تاريخ الدفع:</span>
                  <span className="text-gray-700">{new Date().toLocaleDateString("ar-BH")}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">رقم المرجع:</span>
                  <span className="text-gray-700 font-mono" dir="ltr">
                    #PAY-{Date.now()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
              <Download className="ml-2 h-5 w-5" />
              تحميل الإيصال
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-emerald-600 text-emerald-700 hover:bg-emerald-50"
              asChild
            >
              <Link href="/">
                <Home className="ml-2 h-5 w-5" />
                العودة للرئيسية
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
