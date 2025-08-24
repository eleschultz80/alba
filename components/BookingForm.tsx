"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { ar } from "date-fns/locale"
import { cn } from "@/lib/utils"

export default function BookingForm() {
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    khatibOption: "",
    hospitalityOption: "",
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRadioChange = (value: string, fieldName: string) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Here you would normally send the data to your backend
    // For demo purposes, we'll just simulate a delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    console.log({ ...formData, date })
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-emerald-100 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-emerald-800 mb-2">تم استلام طلب الحجز بنجاح</h2>
        <p className="text-gray-600 mb-6">سيتم التواصل معكم قريباً لتأكيد الحجز</p>
        <Button onClick={() => window.location.href = "/"} className="bg-emerald-600 hover:bg-emerald-700">
          العودة للصفحة الرئيسية
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-lg font-medium">الاسم الكامل</Label>
          <Input 
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="الرجاء إدخال الاسم الكامل"
            className="mt-1 text-right"
            required
          />
        </div>

        <div>
          <Label htmlFor="phone" className="text-lg font-medium">رقم الهاتف</Label>
          <Input 
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="رقم الهاتف للتواصل"
            className="mt-1 text-right"
            required
            dir="ltr"
          />
        </div>

        <div>
          <Label htmlFor="email" className="text-lg font-medium">البريد الإلكتروني</Label>
          <Input 
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="البريد الإلكتروني"
            className="mt-1 text-right"
            required
            dir="ltr"
          />
        </div>

        <div>
          <Label className="text-lg font-medium">تاريخ الحجز</Label>
          <div className="mt-1">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-between text-right font-normal",
                    !date && "text-gray-400"
                  )}
                >
                  {date ? format(date, "PPP", { locale: ar }) : "اختر تاريخ الحجز"}
                  <CalendarIcon className="ml-2 h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  locale={ar}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className="pt-4">
          <Label className="text-lg font-medium">حجز الخطيب</Label>
          <RadioGroup 
            value={formData.khatibOption} 
            onValueChange={(value) => handleRadioChange(value, "khatibOption")}
            className="mt-2 space-y-3"
            required
          >
            <div className="flex items-center justify-end space-x-2 space-x-reverse">
              <Label htmlFor="khatib-self" className="font-normal">سوف أقوم من جهتي بكافة الترتيبات لحجز الخطيب</Label>
              <RadioGroupItem value="self" id="khatib-self" />
            </div>
            <div className="flex items-center justify-end space-x-2 space-x-reverse">
              <Label htmlFor="khatib-admin" className="font-normal">أرغب بأن تكون كافة الترتيبات للخطيب من قبل إدارة الحسينية</Label>
              <RadioGroupItem value="administration" id="khatib-admin" />
            </div>
          </RadioGroup>
        </div>

        <div className="pt-4">
          <Label className="text-lg font-medium">الضيافة</Label>
          <RadioGroup
            value={formData.hospitalityOption}
            onValueChange={(value) => handleRadioChange(value, "hospitalityOption")}
            className="mt-2 space-y-3"
            required
          >
            <div className="flex items-center justify-end space-x-2 space-x-reverse">
              <Label htmlFor="hospitality-yes" className="font-normal">يوجد ضيافة (التواصل مع رئيس لجنة الضيافة)</Label>
              <RadioGroupItem value="yes" id="hospitality-yes" />
            </div>
            <div className="flex items-center justify-end space-x-2 space-x-reverse">
              <Label htmlFor="hospitality-no" className="font-normal">لا يوجد ضيافة</Label>
              <RadioGroupItem value="no" id="hospitality-no" />
            </div>
          </RadioGroup>
        </div>

        <div className="pt-4">
          <Label htmlFor="notes" className="text-lg font-medium">ملاحظات أخرى</Label>
          <Textarea 
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="أي ملاحظات إضافية تود مشاركتها"
            className="mt-1 text-right h-32"
          />
        </div>
      </div>

      <Button 
        type="submit" 
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-lg py-6"
        disabled={isSubmitting}
      >
        {isSubmitting ? "جاري إرسال الطلب..." : "إرسال طلب الحجز"}
      </Button>
    </form>
  )
}