"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

// Check if environment variables are available
if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.error("Supabase environment variables are missing!");
}
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-test-supabase-url.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-test-anon-key';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function PaymentPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    cpr: "",
    email: "",
    amount: "10", // Default amount
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Special handling for amount to ensure it's a valid number
    if (name === "amount") {
      // Only allow numbers and decimal point
      const numericValue = value.replace(/[^0-9.]/g, '');
      
      // Avoid multiple decimal points
      const parts = numericValue.split('.');
      const formattedValue = parts.length > 1 
        ? `${parts[0]}.${parts.slice(1).join('')}` 
        : numericValue;
        
      setFormData(prev => ({ ...prev, [name]: formattedValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = "الرجاء إدخال الاسم الكامل";
    }
    
    if (!formData.cpr.trim()) {
      newErrors.cpr = "الرجاء إدخال رقم البطاقة السكانية";
    } else if (!/^\d{9}$/.test(formData.cpr)) {
      newErrors.cpr = "رقم البطاقة السكانية يجب أن يتكون من 9 أرقام";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "الرجاء إدخال البريد الإلكتروني";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "الرجاء إدخال بريد إلكتروني صحيح";
    }
    
    if (!formData.amount) {
      newErrors.amount = "الرجاء إدخال مبلغ الاشتراك";
    } else {
      const amountValue = parseFloat(formData.amount);
      if (isNaN(amountValue) || amountValue <= 0) {
        newErrors.amount = "الرجاء إدخال مبلغ صحيح أكبر من صفر";
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // 1. Create a payment record in Supabase (pending status)
      const { data: paymentRecord, error: supabaseError } = await supabase
        .from('payments')
        .insert([
          {
            full_name: formData.fullName,
            cpr: formData.cpr,
            email: formData.email,
            amount: parseFloat(formData.amount),
            status: 'pending',
            payment_date: new Date().toISOString(),
          }
        ])
        .select();
      
      if (supabaseError) throw supabaseError;
      
      // 2. Generate payment session with payment gateway
      // Replace this with your actual payment gateway API call
      const paymentSession = await initiatePaymentGateway({
        amount: parseFloat(formData.amount),
        email: formData.email,
        name: formData.fullName,
        paymentId: paymentRecord[0].id, // Use the ID from Supabase record
      });
      
      // 3. Redirect user to payment gateway
      router.push(paymentSession.redirectUrl);
      
    } catch (error) {
      console.error("Payment initiation error:", error);
      alert("حدث خطأ أثناء إنشاء عملية الدفع. الرجاء المحاولة مرة أخرى.");
      setIsSubmitting(false);
    }
  };
  
  // Mock function to simulate payment gateway API call
  // Replace with actual payment gateway integration
  async function initiatePaymentGateway({ amount, email, name, paymentId }: { 
    amount: number, 
    email: string, 
    name: string,
    paymentId: string
  }) {
    // This is a placeholder - replace with actual API call
    // Example: const response = await fetch('https://payment-gateway.com/api/session', {...})
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return mock payment session data
    return {
      sessionId: "sess_" + Math.random().toString(36).substring(2, 15),
      redirectUrl: `/pay/processing?sessionId=sess_123&paymentId=${paymentId}`,
      // In real implementation, redirectUrl would be provided by payment gateway
    };
  }

  return (
    <div className="min-h-screen bg-emerald-50" dir="rtl">
      <Navbar />
      
      <div className="max-w-4xl mx-auto py-16 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">دفع الاشتراك السنوي</h1>
            <p className="text-gray-600">قم بتعبئة البيانات التالية لإتمام عملية الدفع</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName" className="text-lg">الاسم الكامل</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="أدخل الاسم الكامل"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`mt-1 text-lg p-6 ${errors.fullName ? 'border-red-500' : ''}`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="cpr" className="text-lg">رقم البطاقة السكانية</Label>
                <Input
                  id="cpr"
                  name="cpr"
                  placeholder="أدخل رقم البطاقة السكانية"
                  value={formData.cpr}
                  onChange={handleChange}
                  className={`mt-1 text-lg p-6 ${errors.cpr ? 'border-red-500' : ''}`}
                />
                {errors.cpr && (
                  <p className="text-red-500 text-sm mt-1">{errors.cpr}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="email" className="text-lg">البريد الإلكتروني</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="أدخل البريد الإلكتروني"
                  value={formData.email}
                  onChange={handleChange}
                  className={`mt-1 text-lg p-6 ${errors.email ? 'border-red-500' : ''}`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="amount" className="text-lg">مبلغ الاشتراك (دينار بحريني)</Label>
                <div className="relative mt-1">
                  <Input
                    id="amount"
                    name="amount"
                    type="text"
                    inputMode="decimal"
                    placeholder="أدخل مبلغ الاشتراك"
                    value={formData.amount}
                    onChange={handleChange}
                    className={`text-lg p-6 pr-16 ${errors.amount ? 'border-red-500' : ''}`}
                  />
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <span className="text-gray-500">BHD</span>
                  </div>
                </div>
                {errors.amount && (
                  <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
                )}
                <p className="text-gray-500 text-sm mt-2">
                  الحد الأدنى للاشتراك السنوي هو 10 دينار بحريني
                </p>
              </div>
            </div>
            
            <div className="pt-6">
              <Button 
                type="submit" 
                className="w-full text-lg py-6 bg-emerald-600 hover:bg-emerald-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="ml-2 h-5 w-5 animate-spin" />
                    جاري تحويلك إلى صفحة الدفع...
                  </>
                ) : (
                  'إتمام عملية الدفع'
                )}
              </Button>
            </div>
            
            <div className="text-center mt-6 text-sm text-gray-500">
              <p>سيتم تحويلك إلى صفحة الدفع الآمنة لإتمام العملية</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}