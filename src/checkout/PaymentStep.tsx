// The card form. Every purchase types the card again: nothing is saved.
export function PaymentStep() {
  return (
    <form>
      <label>Card number <input name="card" autoComplete="cc-number" /></label>
      <label>Expiry <input name="exp" autoComplete="cc-exp" /></label>
      <button type="submit">Pay now</button>
    </form>
  );
}
