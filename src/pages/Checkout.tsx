import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, CreditCard, Truck, ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/store/useCart';
import { auth, db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import StripePaymentForm from '@/components/StripePaymentForm';
import MomoPaymentForm from "@/components/MtnPayment";
import MomoPaymentPage from './Mtn';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');
//console.log("Stripe Publishable Key:", import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
const BACKEND_URL = import.meta.env.BACKEND_URL || 'http://localhost:8000';
//console.log("Backend URL:", BACKEND_URL);

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'stripe' | 'MTN'>('card');
  const [clientSecret, setClientSecret] = useState<string>('');
  const totalPrice = getTotalPrice();

  useEffect(() => {
    if (step === 2 && paymentMethod === 'stripe') {
      // Create PaymentIntent as soon as the page loads
      fetch(`${BACKEND_URL}/api/create-payment-intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalPrice }),
      })
        .then((res) => res.json())
        .then((data) => setClientSecret(data.clientSecret))
        .catch(err => console.error("Error creating payment intent", err));
    }
    if (step === 2 && paymentMethod === 'MTN'){
      fetch(`${BACKEND_URL}/api/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalPrice }),
      })
        .then((res) => res.json())
        .catch(err => console.error("Error creating payment for MTN", err));
    }
  }, [step, paymentMethod, totalPrice]);

  const [formData, setFormData] = useState({
    email: auth.currentUser?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      toast.error("Please login to place an order");
      return;
    }

    setIsProcessing(true);
    try {
      // Create order document in Firestore
      await addDoc(collection(db, 'orders'), {
        userId: auth.currentUser.uid,
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        total: totalPrice,
        status: paymentMethod === 'card' ? 'pending' : 'paid',
        paymentMethod: paymentMethod,
        createdAt: serverTimestamp(),
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          zip: formData.zip
        }
      });

      setStep(4); // Success step
      clearCart();
      toast.success("Order placed successfully!");
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0 && step < 4) {
    return (
      <div className="container mx-auto px-4 py-24 text-center space-y-6">
        <h2 className="text-3xl font-bold">Your cart is empty</h2>
        <p className="text-neutral-500">Add some products before checking out.</p>
        <Button onClick={() => navigate('/')} size="lg">Go Shopping</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 lg:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Steps Header */}
            <div className="flex items-center gap-4 sm:gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`flex items-center gap-2 sm:gap-3 ${step === i ? 'text-black' : 'text-neutral-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors ${step >= i ? 'bg-black text-white border-black' : 'border-neutral-200'}`}>
                    {step > i ? <CheckCircle2 className="w-5 h-5" /> : i}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-wider hidden sm:block">
                    {i === 1 ? 'Shipping' : i === 2 ? 'Payment' : 'Review'}
                  </span>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 4 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-12 text-center border-2 border-emerald-100 space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h2 className="text-4xl font-bold">Thank You for Your Order!</h2>
                  <p className="text-neutral-500 max-w-md mx-auto text-lg">
                    Order #MX-{Math.floor(Math.random() * 1000000)} has been placed. You'll receive a confirmation email shortly.
                  </p>
                  <Button size="lg" className="h-14 px-12 text-lg" onClick={() => navigate('/')}>
                    Back to Home
                  </Button>
                </motion.div>
              ) : (
                <motion.div 
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNextStep(); }} className="space-y-8">
                    {step === 1 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold flex items-center gap-3">
                          <Truck className="w-6 h-6" />
                          Shipping Information
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <Input name="firstName" placeholder="First Name" required value={formData.firstName} onChange={handleInputChange} className="h-12" />
                          <Input name="lastName" placeholder="Last Name" required value={formData.lastName} onChange={handleInputChange} className="h-12" />
                        </div>
                        <Input name="email" type="email" placeholder="Email Address" required value={formData.email} onChange={handleInputChange} className="h-12" />
                        <Input name="address" placeholder="Residential Address" required value={formData.address} onChange={handleInputChange} className="h-12" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <Input name="city" placeholder="City" required value={formData.city} onChange={handleInputChange} className="h-12" />
                          <Input name="zip" placeholder="Zip Code" required value={formData.zip} onChange={handleInputChange} className="h-12" />
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold flex items-center gap-3">
                          <CreditCard className="w-6 h-6" />
                          Payment Method
                        </h3>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Button 
                            type="button" 
                            variant={paymentMethod === 'card' ? 'default' : 'outline'}
                            className={`flex-1 h-14 rounded-2xl ${paymentMethod === 'card' ? 'bg-black text-white' : 'border-neutral-200'}`}
                            onClick={() => setPaymentMethod('card')}
                          >
                            <CreditCard className="w-5 h-5 mr-2" />
                            Credit Card
                          </Button>
                          <Button 
                            type="button" 
                            variant={paymentMethod === 'paypal' ? 'default' : 'outline'}
                            className={`flex-1 h-14 rounded-2xl ${paymentMethod === 'paypal' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'border-blue-200 text-blue-600'}`}
                            onClick={() => setPaymentMethod('paypal')}
                          >
                            PayPal
                          </Button>
                          <Button 
                            type="button" 
                            variant={paymentMethod === 'stripe' ? 'default' : 'outline'}
                            className={`flex-1 h-14 rounded-2xl ${paymentMethod === 'stripe' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border-indigo-200 text-indigo-600'}`}
                            onClick={() => setPaymentMethod('stripe')}
                          >
                            Stripe

                          </Button>
                          <Button 
                            type="button" 
                            variant={paymentMethod === 'MTN' ? 'default' : 'outline'}
                            className={`flex-1 h-14 rounded-2xl ${paymentMethod === 'MTN' ? 'bg-yellow-600 text-white hover:bg-indigo-700' : 'border-indigo-200 text-indigo-600'}`}
                            onClick={() => setPaymentMethod('MTN')}
                          >
                            MTN
                            
                          </Button>
                        </div>

                        {paymentMethod === 'card' && (
                          <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200 space-y-4">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-bold">Manual Card Entry (Demo)</span>
                              <div className="flex gap-2">
                                <div className="w-8 h-5 bg-neutral-200 rounded"></div>
                                <div className="w-8 h-5 bg-neutral-200 rounded"></div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <Input name="cardNumber" placeholder="Card Number" required value={formData.cardNumber} onChange={handleInputChange} className="h-12 font-mono" />
                              <div className="grid grid-cols-2 gap-4">
                                <Input name="expiry" placeholder="MM / YY" required value={formData.expiry} onChange={handleInputChange} className="h-12" />
                                <Input name="cvv" placeholder="CVV" required value={formData.cvv} onChange={handleInputChange} className="h-12" />
                              </div>
                            </div>
                          </div>
                        )}

                        {paymentMethod === 'paypal' && (
                          <div className="p-6 bg-blue-50/30 rounded-2xl border border-blue-100">
                            <PayPalScriptProvider options={{ clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "test" }}>
                              <PayPalButtons 
                                style={{ layout: "vertical", shape: "pill" }} 
                                createOrder={(data, actions) => {
                                  return actions.order.create({
                                    intent: "CAPTURE",
                                    purchase_units: [{
                                      amount: {
                                        currency_code: "USD",
                                        value: totalPrice.toFixed(2),
                                      },
                                    }],
                                  });
                                }}
                                onApprove={async (data, actions) => {
                                  if (actions.order) {
                                    await actions.order.capture();
                                    setStep(3);
                                  }
                                }}
                              />
                            </PayPalScriptProvider>
                          </div>
                        )}

                        {paymentMethod === 'stripe' && clientSecret && (
                          <div className="p-6 bg-indigo-50/30 rounded-2xl border border-indigo-100">
                            <Elements stripe={stripePromise} options={{ clientSecret }}>
                              <StripePaymentForm totalAmount={totalPrice} onSuccess={() => setStep(3)} />
                            </Elements>
                          </div>
                        )}
                        
                        {paymentMethod === 'stripe' && !clientSecret && (
                          <div className="p-12 text-center text-neutral-400">
                            Initializing secure payment...
                          </div>
                        )}

                        {paymentMethod === 'MTN' &&  (
                          <div className="p-6 bg-yellow-50/30 rounded-2xl ">
                            {/* <MomoPaymentForm/> */}
                            <MomoPaymentPage/>
                          </div>
                        )}


                        <div className="flex items-center gap-2 text-sm text-neutral-500">
                          <Lock className="w-4 h-4" />
                          All payments are encrypted and secure
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold flex items-center gap-3">
                          <ShieldCheck className="w-6 h-6" />
                          Review Your Order
                        </h3>
                        <div className="bg-neutral-50 rounded-2xl p-6 space-y-4 border border-neutral-200 text-sm">
                          <div>
                            <p className="text-neutral-500 font-medium mb-1">Shipping To</p>
                            <p className="font-bold">{formData.firstName} {formData.lastName}</p>
                            <p className="text-neutral-600">{formData.address}, {formData.city}, {formData.zip}</p>
                          </div>
                          <Separator />
                          <div>
                            <p className="text-neutral-500 font-medium mb-1">Payment Method</p>
                            <p className="font-bold flex items-center gap-2">
                              {paymentMethod === 'card' && <><CreditCard className="w-4 h-4" /> Card ending in {formData.cardNumber.slice(-4) || '4242'}</>}
                              {paymentMethod === 'paypal' && <>PayPal Account</>}
                              {paymentMethod === 'stripe' && <>Stripe Terminal</>}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-8">
                      <Button 
                        type="button" 
                        variant="ghost" 
                        className="h-12 px-6" 
                        onClick={() => step > 1 && setStep(step - 1)}
                        disabled={step === 1}
                      >
                        <ArrowLeft className="mr-2 w-4 h-4" />
                        Back
                      </Button>
                      <Button 
                        type="submit" 
                        className="h-12 px-10 bg-black font-bold text-base shadow-xl"
                        disabled={isProcessing}
                      >
                        {isProcessing ? 'Processing...' : step === 3 ? 'Place Order' : 'Next Step'}
                        {step < 3 && !isProcessing && <ArrowRight className="ml-2 w-4 h-4" />}
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar / Summary */}
          {step < 4 && (
            <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
              <div className="bg-white rounded-3xl border border-neutral-100 shadow-2xl shadow-black/5 p-8 space-y-6">
                <h4 className="font-bold text-lg">Order Summary</h4>
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 bg-neutral-50 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-bold truncate">{item.name}</p>
                        <p className="text-xs text-neutral-500">Qty: {item.quantity}</p>
                        <p className="text-sm font-medium mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Subtotal</span>
                    <span className="font-medium">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Shipping</span>
                    <span className="text-emerald-600 font-bold uppercase tracking-tighter">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Tax</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-4 p-4 rounded-xl bg-orange-50/50 border border-orange-100 flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  <p className="text-[10px] text-orange-800 leading-normal">
                    Safe Shopping Guarantee. Your data is protected by industry standard encryption.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
