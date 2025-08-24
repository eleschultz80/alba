"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import Navbar from "@/components/Navbar";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function PaymentProcessingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'failed'>('loading');
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  useEffect(() => {
    async function verifyPayment() {
      try {
        // Get the session ID and payment ID from URL parameters
        const sessionId = searchParams.get('sessionId');
        const paymentId = searchParams.get('paymentId');
        
        if (!sessionId || !paymentId) {
          throw new Error("Missing payment information");
        }
        
        // In a real implementation, verify the payment status with the payment gateway
        // const paymentStatus = await checkPaymentStatus(sessionId);
        
        // For demo purposes, we'll simulate a successful payment
        const paymentStatus = { status: 'succeeded' };
        
        // Get the payment record from Supabase
        const { data: paymentRecord, error: fetchError } = await supabase
          .from('payments')
          .select('*')
          .eq('id', paymentId)
          .single();
          
        if (fetchError) throw fetchError;
        
        // Update the payment status in Supabase
        const { error: updateError } = await supabase
          .from('payments')
          .update({ 
            status: paymentStatus.status === 'succeeded' ? 'completed' : 'failed',
            payment_completed_at: paymentStatus.status === 'succeeded' ? new Date().toISOString() : null,
            // You can add more fields like transaction_id, payment_method, etc.
          })
          .eq('id', paymentId);
          
        if (updateError) throw updateError;
        
        // Set the UI state based on payment status
        setStatus(paymentStatus.status === 'succeeded' ? 'success' : 'failed');
        setPaymentDetails(paymentRecord);
        
      } catch (error) {
        console.error("Payment verification error:", error);
        setStatus('failed');
      }
    }
    
    verifyPayment();
  }, [searchParams]);

  // Function to check payment status with payment gateway
  // This is a placeholder - replace with actual API call
  async function checkPaymentStatus(sessionId: string) {
    // Example:
    // const response = await fetch(`https://api.payment-gateway.com/sessions/${sessionId}`);
    // return await response.json();
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Return mock payment status
    return { status: 'succeeded' };
  }

  return (
    <div className="min-h-screen bg-emerald-50" dir="rtl">
      <Navbar />
      
      <div className="max-w-4xl mx-auto py-16 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          {status === 'loading' && (
            <div className="py-12">
              <Loader2 className="h-16 w-16 animate-spin text-emerald-600 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">جاري التحقق من عملية الدفع</h2>
              <p className="text-gray-600">الرجاء الانتظار بينما نتحقق من حالة الدفع...</p>
            </div>
          )}
          
          {status === 'success' && (
            <div className="py-8">
              <CheckCircle className="h-20 w-20 text-emerald-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-emerald-800 mb-4">تمت عملية الدفع بنجاح!</h2>
              <p className="text-xl text-gray-700 mb-8">
                شكراً لك على دفع الاشتراك السنوي لحسينية البنائين
              </p>
              
              {paymentDetails && (
                <div className="bg-emerald-50 rounded-xl p-6 max-w-md mx-auto mb-8">
                  <h3 className="font-bold text-emerald-800 mb-4 text-lg">تفاصيل عملية الدفع</h3>
                  <div className="space-y-2 text-right">
                    <div className="flex justify-between">
                      <span className="text-gray-600">الاسم:</span>
                      <span className="font-medium">{paymentDetails.full_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">المبلغ:</span>
                      <span className="font-medium">{paymentDetails.amount} دينار بحريني</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">تاريخ الدفع:</span>
                      <span className="font-medium">
                        {new Date().toLocaleDateString('ar-BH')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">رقم العملية:</span>
                      <span className="font-medium" dir="ltr">{paymentDetails.id.substring(0, 8)}</span>
                    </div>
                  </div>
                </div>
              )}
              
              <Button 
                onClick={() => router.push('/')}
                className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-3"
              >
                العودة إلى الصفحة الرئيسية
              </Button>
            </div>
          )}
          
          {status === 'failed' && (
            <div className="py-8">
              <XCircle className="h-20 w-20 text-red-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-red-800 mb-4">فشلت عملية الدفع</h2>
              <p className="text-gray-700 mb-8 max-w-md mx-auto">
                نعتذر، حدث خطأ أثناء معالجة عملية الدفع. يرجى المحاولة مرة أخرى أو التواصل مع إدارة الحسينية.
              </p>
              <div className="space-x-4 space-x-reverse">
                <Button 
                  onClick={() => router.push('/pay')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-lg px-6 py-3 ml-4"
                >
                  المحاولة مرة أخرى
                </Button>
                <Button 
                  onClick={() => router.push('/')}
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 text-lg px-6 py-3"
                >
                  العودة للرئيسية
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}