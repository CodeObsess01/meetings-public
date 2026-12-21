# The checkout API, as the apps call it

Base path `/api` (the gateway adds `x-user-id` for a signed-in shopper).

- `POST /sessions` `{ email }` → `{ id, customerId, guest }`
- `POST /quote` `{ postcode? }` → `{ minDays, maxDays, carrierDate }` (a range without a postcode)

## Saved cards (the agreed contract: checkout-api implements exactly this)

- `GET /customers/me/cards` → `[{ id, brand, last4, expMonth, expYear }]`
- `POST /customers/me/cards` `{ paymentMethodId }` → the saved card (opt-in: only when the shopper ticked "Save this card")
- `DELETE /customers/me/cards/:id` → 204

Signed-in shoppers only; a guest gets 404. Card numbers never reach the API: web tokenises with Stripe.js
(`src/payment/stripe.ts`), iOS with the Stripe SDK (`CheckoutApp/Payment/StripeCard.swift`); both send the payment
method id.
