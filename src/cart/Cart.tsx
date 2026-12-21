import { FREE_DELIVERY_THRESHOLD, CURRENCY } from '../config.ts';

export type CartLine = { sku: string; name: string; price: number; qty: number };

// The cart: its lines, total and a free delivery badge once the total qualifies.
export function Cart({ lines }: { lines: CartLine[] }) {
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  return (
    <section aria-label="Cart">
      <ul>{lines.map((l) => <li key={l.sku}>{l.qty} × {l.name}</li>)}</ul>
      <p>Total {total.toFixed(2)} {CURRENCY}</p>
      {qualifiesForFreeDelivery(total) && (
        <span role="img" aria-label="free delivery">Free delivery</span>
      )}
    </section>
  );
}
export const qualifiesForFreeDelivery = (total: number) => total >= FREE_DELIVERY_THRESHOLD;
