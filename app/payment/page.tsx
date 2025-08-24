"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CreditCard, Shield, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface PaymentFormData {
  name: string
  mobile: string
  idNumber: string
  email: string
}

export default function PaymentPage() {
  const [formData, setFormData] = useState<PaymentFormData>({
    name: "",
    mobile: "",
    idNumber: "",
    email: "",
  })
  const [errors, setErrors] = useState<Partial<PaymentFormData>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: Partial<PaymentFormData> = {}

    if (!formData.name.trim()) {
      newErrors.name = "الاسم مطلوب"
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "رقم الهاتف مطلوب"
    } else if (!/^[0-9+\-\s()]+$/.test(formData.mobile)) {
      newErrors.mobile = "رقم الهاتف غير صحيح"
    }

    if (!formData.idNumber.trim()) {
      newErrors.idNumber = "رقم الهوية مطلوب"
    } else if (!/^[0-9]+$/.test(formData.idNumber)) {
      newErrors.idNumber = "رقم الهوية يجب أن يحتوي على أرقام فقط"
    }

    if (!formData.email.trim()) {
      newErrors.email = "البريد الإلكتروني مطلوب"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "البريد الإلكتروني غير صحيح"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof PaymentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      // TODO: Replace this with your actual payment gateway integration
      // This is where you'll integrate your payment gateway
      await processPayment(formData)
    } catch (error) {
      console.error("Payment processing error:", error)
      // Handle error appropriately
    } finally {
      setIsLoading(false)
    }
  }

  // This function should be replaced with your actual payment gateway integration
  const processPayment = async (data: PaymentFormData) => {
    // Simulate API call - replace with your payment gateway
    console.log("Processing payment for:", data)

    // Example: Redirect to payment gateway
    // window.location.href = `https://your-payment-gateway.com/pay?amount=100&customer=${encodeURIComponent(data.name)}&email=${encodeURIComponent(data.email)}`

    // For now, just log the data
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // TODO: Replace with actual payment gateway redirect
    alert("سيتم توجيهك إلى بوابة الدفع قريباً")
  }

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

            <div className="hidden md:flex items-center space-x-8 space-x-reverse">
              <Link href="/" className="text-gray-700 hover:text-emerald-700 font-semibold transition-colors">
                الرئيسية
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-emerald-700 font-semibold transition-colors">
                عن الحسينية
              </Link>
              <Link href="/board" className="text-gray-700 hover:text-emerald-700 font-semibold transition-colors">
                مجلس الإدارة
              </Link>
              <Link
                href="/payment"
                className="text-emerald-700 hover:text-emerald-900 font-semibold border-b-2 border-emerald-600 pb-1"
              >
                دفع الاشتراك
              </Link>
              <Link
                href="/booking"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
              >
                حجز الحسينية
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Payment Form Section */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-emerald-800 mb-4">دفع الاشتراك السنوي</h1>
            <p className="text-lg text-gray-600">يرجى ملء البيانات المطلوبة لإتمام عملية دفع الاشتراك السنوي</p>
          </div>

          {/* Payment Info Card */}
          <Card className="mb-6 border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-emerald-800 flex items-center">
                <CreditCard className="ml-3 h-6 w-6" />
                معلومات الاشتراك
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">نوع الاشتراك:</span>
                  <span className="text-emerald-700 font-bold">اشتراك سنوي</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">المبلغ:</span>
                  <span className="text-emerald-700 font-bold">100 د.ب</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Card */}
          <Card className="border-emerald-200">
            <CardHeader>
              <CardTitle className="text-emerald-800">البيانات الشخصية</CardTitle>
              <CardDescription>يرجى ملء جميع الحقول المطلوبة بدقة</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-right font-semibold">
                    الاسم الكامل *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="أدخل اسمك الكامل"
                    className={`text-right ${errors.name ? "border-red-500" : "border-emerald-200 focus:border-emerald-500"}`}
                    required
                  />
                  {errors.name && <p className="text-red-500 text-sm text-right">{errors.name}</p>}
                </div>

                {/* Mobile Field */}
                <div className="space-y-2">
                  <Label htmlFor="mobile" className="text-right font-semibold">
                    رقم الهاتف *
                  </Label>
                  <Input
                    id="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange("mobile", e.target.value)}
                    placeholder="مثال: +973 XXXX XXXX"
                    className={`text-right ${errors.mobile ? "border-red-500" : "border-emerald-200 focus:border-emerald-500"}`}
                    required
                  />
                  {errors.mobile && <p className="text-red-500 text-sm text-right">{errors.mobile}</p>}
                </div>

                {/* ID Number Field */}
                <div className="space-y-2">
                  <Label htmlFor="idNumber" className="text-right font-semibold">
                    رقم الهوية *
                  </Label>
                  <Input
                    id="idNumber"
                    type="text"
                    value={formData.idNumber}
                    onChange={(e) => handleInputChange("idNumber", e.target.value)}
                    placeholder="أدخل رقم الهوية"
                    className={`text-right ${errors.idNumber ? "border-red-500" : "border-emerald-200 focus:border-emerald-500"}`}
                    required
                  />
                  {errors.idNumber && <p className="text-red-500 text-sm text-right">{errors.idNumber}</p>}
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-right font-semibold">
                    البريد الإلكتروني *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="example@email.com"
                    className={`${errors.email ? "border-red-500" : "border-emerald-200 focus:border-emerald-500"}`}
                    dir="ltr"
                    required
                  />
                  {errors.email && <p className="text-red-500 text-sm text-right">{errors.email}</p>}
                </div>

                {/* Security Notice */}
                <Alert className="border-emerald-200 bg-emerald-50">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <AlertDescription className="text-emerald-800">
                    جميع بياناتك محمية ومشفرة. لن يتم مشاركة معلوماتك الشخصية مع أي جهة خارجية.
                  </AlertDescription>
                </Alert>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-lg py-3"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white ml-2"></div>
                      جاري المعالجة...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <CreditCard className="ml-2 h-5 w-5" />
                      المتابعة إلى الدفع
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Payment Methods Info */}
          <Card className="mt-6 border-emerald-200">
            <CardHeader>
              <CardTitle className="text-emerald-800 flex items-center">
                <CheckCircle className="ml-3 h-6 w-6" />
                طرق الدفع المتاحة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-gray-700 mb-2">البطاقات البنكية</div>
                  <p className="text-sm text-gray-600">فيزا، ماستركارد</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-gray-700 mb-2">المحافظ الرقمية</div>
                  <p className="text-sm text-gray-600">BenefitPay، STC Pay</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-gray-700 mb-2">التحويل البنكي</div>
                  <p className="text-sm text-gray-600">جميع البنوك المحلية</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-800 text-white py-12 mt-12">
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
                <Link href="/about" className="block text-emerald-200 hover:text-white transition-colors">
                  عن الحسينية
                </Link>
                <Link href="/board" className="block text-emerald-200 hover:text-white transition-colors">
                  مجلس الإدارة
                </Link>
                <Link href="/booking" className="block text-emerald-200 hover:text-white transition-colors">
                  حجز الحسينية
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
