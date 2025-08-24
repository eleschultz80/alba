// Payment Gateway Integration Helper
// This file contains helper functions to make payment gateway integration easier

export interface PaymentData {
  name: string
  mobile: string
  idNumber: string
  email: string
  amount: number
  currency: string
  description: string
}

export interface PaymentGatewayConfig {
  apiKey: string
  merchantId: string
  baseUrl: string
  successUrl: string
  cancelUrl: string
  webhookUrl: string
}

// Example configuration - replace with your actual payment gateway details
export const defaultPaymentConfig: Partial<PaymentGatewayConfig> = {
  baseUrl: "https://your-payment-gateway.com/api",
  successUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/success`,
  cancelUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/cancel`,
  webhookUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/api/payment/webhook`,
}

// Helper function to prepare payment data
export const preparePaymentData = (formData: any): PaymentData => {
  return {
    name: formData.name,
    mobile: formData.mobile,
    idNumber: formData.idNumber,
    email: formData.email,
    amount: 100, // 100 BHD - adjust as needed
    currency: "BHD",
    description: "اشتراك سنوي - حسينية البنائين",
  }
}

// Example integration functions - replace with your actual payment gateway API calls

export const createPaymentSession = async (paymentData: PaymentData, config: PaymentGatewayConfig): Promise<string> => {
  // TODO: Replace with your actual payment gateway API call
  const response = await fetch(`${config.baseUrl}/create-session`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      merchant_id: config.merchantId,
      amount: paymentData.amount,
      currency: paymentData.currency,
      customer_name: paymentData.name,
      customer_email: paymentData.email,
      customer_phone: paymentData.mobile,
      description: paymentData.description,
      success_url: config.successUrl,
      cancel_url: config.cancelUrl,
      webhook_url: config.webhookUrl,
      metadata: {
        id_number: paymentData.idNumber,
        source: "hussainiya_subscription",
      },
    }),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || "Payment session creation failed")
  }

  return result.payment_url || result.checkout_url
}

// Example redirect function
export const redirectToPaymentGateway = (paymentUrl: string) => {
  window.location.href = paymentUrl
}

// Validation helpers
export const validatePaymentData = (data: PaymentData): string[] => {
  const errors: string[] = []

  if (!data.name.trim()) errors.push("الاسم مطلوب")
  if (!data.mobile.trim()) errors.push("رقم الهاتف مطلوب")
  if (!data.idNumber.trim()) errors.push("رقم الهوية مطلوب")
  if (!data.email.trim()) errors.push("البريد الإلكتروني مطلوب")
  if (data.amount <= 0) errors.push("المبلغ غير صحيح")

  return errors
}
