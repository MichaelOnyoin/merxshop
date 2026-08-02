import { FormEvent, useEffect, useRef, useState } from "react";
import "./MomoPaymentPage.css";

type PaymentStatus =
  | "IDLE"
  | "REQUESTING"
  | "PENDING"
  | "SUCCESSFUL"
  | "FAILED";

interface CreatePaymentResponse {
  referenceId: string;
  status: "PENDING";
}

interface PaymentStatusResponse {
  status: "PENDING" | "SUCCESSFUL" | "FAILED";
  reason?: string;
  financialTransactionId?: string;
}

const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 20;

export default function MomoPaymentPage() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<PaymentStatus>("IDLE");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [transactionId, setTransactionId] = useState("");

  const stoppedRef = useRef(false);

  useEffect(() => {
    return () => {
      stoppedRef.current = true;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!isValidUgandanPhoneNumber(phoneNumber)) {
      setStatus("FAILED");
      setMessage("Enter a valid MTN number, for example 0772123456.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setStatus("FAILED");
      setMessage("Enter a valid payment amount.");
      return;
    }

    stoppedRef.current = false;
    setStatus("REQUESTING");
    setMessage("Sending payment request...");
    setReferenceId("");
    setTransactionId("");

    try {
      const response = await fetch("http://localhost:8000/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phoneNumber,
          amount: numericAmount,
          orderId: crypto.randomUUID(),
        }),
      });

      const result = (await response.json()) as
        | CreatePaymentResponse
        | { message?: string };

      if (!response.ok) {
        throw new Error(
          "message" in result
            ? result.message
            : "Could not initiate payment.",
        );
      }

      const payment = result as CreatePaymentResponse;

      setReferenceId(payment.referenceId);
      setStatus("PENDING");
      setMessage(
        "A payment request was sent to your phone. Enter your MoMo PIN to approve it.",
      );

      await pollPaymentStatus(payment.referenceId);
    } catch (error) {
      setStatus("FAILED");
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not initiate the payment.",
      );
    }
  }

  async function pollPaymentStatus(paymentReferenceId: string) {
    for (
      let attempt = 1;
      attempt <= MAX_POLL_ATTEMPTS;
      attempt++
    ) {
      await delay(POLL_INTERVAL_MS);

      if (stoppedRef.current) {
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:8000/api/payments/${paymentReferenceId}`,
        );

        const result = (await response.json()) as
          | PaymentStatusResponse
          | { message?: string };

        if (!response.ok) {
          throw new Error(
            "message" in result
              ? result.message
              : "Could not check payment status.",
          );
        }

        const payment = result as PaymentStatusResponse;

        if (payment.status === "SUCCESSFUL") {
          setStatus("SUCCESSFUL");
          setMessage("Your MTN MoMo payment was successful.");
          setTransactionId(payment.financialTransactionId ?? "");
          return;
        }

        if (payment.status === "FAILED") {
          setStatus("FAILED");
          setMessage(
            payment.reason || "The payment was declined or failed.",
          );
          return;
        }
      } catch (error) {
        // Continue polling when one status request fails temporarily.
        console.error("Status check failed:", error);
      }
    }

    setStatus("PENDING");
    setMessage(
      "The payment is still pending. Please check your phone or try again shortly.",
    );
  }

  function resetPayment() {
    stoppedRef.current = true;
    setPhoneNumber("");
    setAmount("");
    setStatus("IDLE");
    setMessage("");
    setReferenceId("");
    setTransactionId("");
  }

  const isProcessing =
    status === "REQUESTING" || status === "PENDING";

  return (
    <main className="momo-page">
      <section className="momo-card">
        <div className="momo-header">
          <div className="momo-logo" aria-hidden="true">
            MTN
          </div>

          <div>
            <p className="momo-eyebrow">Secure mobile payment</p>
            <h1>Pay with MTN MoMo</h1>
            <p>
              Enter your MTN number and approve the payment request
              on your phone.
            </p>
          </div>
        </div>

        <form className="momo-form" onSubmit={handleSubmit}>
          <label htmlFor="phoneNumber">MTN phone number</label>

          <div className="phone-input">
            <span>UG +256</span>
            <input
              id="phoneNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0772 123 456"
              value={phoneNumber}
              onChange={(event) =>
                setPhoneNumber(event.target.value)
              }
              disabled={isProcessing}
              required
            />
          </div>

          <small>
            You can enter the number as 0772123456 or 256772123456.
          </small>

          <label htmlFor="amount">Amount</label>

          <div className="amount-input">
            <span>UGX</span>
            <input
              id="amount"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="10,000"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              disabled={isProcessing}
              required
            />
          </div>

          <button
            className="pay-button"
            type="submit"
            disabled={isProcessing}
          >
            {status === "REQUESTING" && (
              <span className="spinner" aria-hidden="true" />
            )}

            {status === "REQUESTING"
              ? "Sending request..."
              : status === "PENDING"
                ? "Waiting for approval..."
                : "Pay with MoMo"}
          </button>
        </form>

        {message && (
          <div
            className={`payment-alert payment-alert--${status.toLowerCase()}`}
            role="status"
          >
            <strong>{getStatusTitle(status)}</strong>
            <p>{message}</p>

            {referenceId && (
              <small>Reference: {referenceId}</small>
            )}

            {transactionId && (
              <small>Transaction: {transactionId}</small>
            )}
          </div>
        )}

        {(status === "SUCCESSFUL" || status === "FAILED") && (
          <button
            className="reset-button"
            type="button"
            onClick={resetPayment}
          >
            Make another payment
          </button>
        )}

        <p className="security-note">
          Your MoMo PIN is entered only on your phone. Never enter it
          on this page.
        </p>
      </section>
    </main>
  );
}

function isValidUgandanPhoneNumber(phoneNumber: string) {
  const normalized = phoneNumber.replace(/\D/g, "");

  return /^(?:256|0)?7\d{8}$/.test(normalized);
}

function getStatusTitle(status: PaymentStatus) {
  switch (status) {
    case "REQUESTING":
      return "Sending request";
    case "PENDING":
      return "Approval required";
    case "SUCCESSFUL":
      return "Payment successful";
    case "FAILED":
      return "Payment unsuccessful";
    default:
      return "";
  }
}

function delay(milliseconds: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}