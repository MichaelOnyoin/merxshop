export interface PaymentRequest {
  amount: number;
  phoneNumber: string;
  orderId: string;
}

export interface CreatedPayment {
  referenceId: string;
  status: "PENDING";
}

export interface PaymentResult {
  referenceId?: string;
  status: "PENDING" | "SUCCESSFUL" | "FAILED";
  reason?: string;
  financialTransactionId?: string;
}

export async function initiateMomoPayment(
  payment: PaymentRequest,
): Promise<CreatedPayment> {
  const response = await fetch("/api/payments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payment),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ?? "Could not initiate payment.",
    );
  }

  return result;
}

export async function checkMomoPayment(
  referenceId: string,
): Promise<PaymentResult> {
  const response = await fetch(
    `/api/payments/${referenceId}`,
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ?? "Could not check payment.",
    );
  }

  return result;
}