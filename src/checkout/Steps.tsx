import { PaymentStep } from './PaymentStep.tsx';

export const STEPS = ['cart', 'address', 'delivery', 'payment'] as const;

// The delivery date is shown on the delivery step only, once the carrier's quote for the address is back.
export function Steps({ step, carrierDate }: { step: (typeof STEPS)[number]; carrierDate: string | null }) {
  return (
    <ol>
      {STEPS.map((s) => <li key={s} aria-current={s === step ? 'step' : undefined}>{s}</li>)}
      {step === 'delivery' && carrierDate && <p>Arrives {carrierDate}</p>}
      {step === 'payment' && <PaymentStep />}
    </ol>
  );
}
