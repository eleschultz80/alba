import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { XCircle, ArrowRight, Home } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white" dir="rtl">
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

      {/* Cancel Message */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="h-12 w-12 text-red-600" />
            </div>
            <h1 className="text-4xl font-bold text-red-800 mb-4">تم إلغاء عملية الدفع</h1>
            <p className="text-lg text-gray-600">
              لم يتم إتمام عملية الدفع. يمكنك المحاولة مرة أخرى أو التواصل معنا للمساعدة.
            </p>
          </div>

          <Card className="border-red-200 mb-8">
            <CardHeader className="bg-red-50">
              <CardTitle className="text-red-800">ماذا حدث؟</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-right space-y-3">
                <p className="text-gray-600">• تم إلغاء عملية الدفع من قبل المستخدم</p>
                <p className="text-gray-600">• لم يتم خصم أي مبلغ من حسابك</p>
                <p className="text-gray-600">• يمكنك المحاولة مرة أخرى في أي وقت</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/payment">
                <ArrowRight className="ml-2 h-5 w-5" />
                المحاولة مرة أخرى
              </Link>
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
