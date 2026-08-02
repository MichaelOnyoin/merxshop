import { FormEvent, useState } from "react";
import {
  checkMomoPayment,
  initiateMomoPayment,
} from "../services/payment";
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Label } from './ui/label'

type UiStatus =
  | "IDLE"
  | "REQUESTING"
  | "PENDING"
  | "SUCCESSFUL"
  | "FAILED";

export default function MomoPaymentForm() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [amount, setAmount] = useState(1000);
  const [status, setStatus] =
    useState<UiStatus>("IDLE");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("REQUESTING");
    setMessage("");

    try {
      const payment = await initiateMomoPayment({
        phoneNumber,
        amount,
        orderId: crypto.randomUUID(),
      });

      setStatus("PENDING");
      setMessage(
        "Approve the payment request on your phone.",
      );

      await pollPayment(payment.referenceId);
    } catch (error) {
      setStatus("FAILED");
      setMessage(
        error instanceof Error
          ? error.message
          : "Payment could not be initiated.",
      );
    }
  }

  async function pollPayment(referenceId: string) {
    const maximumAttempts = 20;

    for (
      let attempt = 0;
      attempt < maximumAttempts;
      attempt++
    ) {
      await delay(3000);

      const payment =
        await checkMomoPayment(referenceId);

      if (payment.status === "SUCCESSFUL") {
        setStatus("SUCCESSFUL");
        setMessage("Payment received successfully.");
        return;
      }

      if (payment.status === "FAILED") {
        setStatus("FAILED");
        setMessage(
          payment.reason ?? "The payment failed.",
        );
        return;
      }
    }

    setMessage(
      "Payment is still pending. You can check again shortly.",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-neutral-200 space-y-4">
      <Label>
        MTN phone number
        <Input
          type="tel"
          placeholder="0772123456"
          value={phoneNumber}
          onChange={(event) =>
            setPhoneNumber(event.target.value)
          }
          required
          className=""
        />
      </Label>

      <Label>
        Amount
        <Input
          type="number"
          min="1"
          value={amount}
          onChange={(event) =>
            setAmount(Number(event.target.value))
          }
          required
          className=""
        />
      </Label>

      <Button
        type="submit"
        disabled={
          status === "REQUESTING" ||
          status === "PENDING"
        }
        className="w-full h-12 bg-yellow-300 text-white font-bold rounded-xl shadow-lg hover:bg-yellow-200 "
      >
        {status === "REQUESTING"
          ? "Sending request..."
          : status === "PENDING"
            ? "Waiting for approval..."
            : "Pay with MTN MoMo"}
      </Button>

      {message && <p>{message}</p>}
    </form>
  );
}

function delay(milliseconds: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}