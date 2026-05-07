import React, { useState, useEffect } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface StripePaymentFormProps {
  totalAmount: number;
  onSuccess: () => void;
}

export default function StripePaymentForm({ totalAmount, onSuccess }: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // Return URL is required, but since we are doing client side flow we can handle success here
        return_url: window.location.origin + "/checkout", 
      },
      redirect: 'if_required' 
    });

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "An error occurred.");
      } else {
        setMessage("An unexpected error occurred.");
      }
      toast.error(error.message || "Payment failed");
    } else {
      // Payment succeeded or requires additional action but confirmPayment handled it
      onSuccess();
    }

    setIsLoading(false);
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement id="payment-element" options={{ layout: 'tabs' }} />
      <Button
        disabled={isLoading || !stripe || !elements}
        id="submit"
        className="w-full h-12 bg-black text-white font-bold rounded-xl shadow-lg hover:bg-neutral-800 disabled:opacity-50"
      >
        <span id="button-text">
          {isLoading ? <div className="spinner" id="spinner"></div> : `Pay $${totalAmount.toFixed(2)}`}
        </span>
      </Button>
      {message && <div id="payment-message" className="text-red-500 text-sm text-center font-medium">{message}</div>}
    </form>
  );
}
