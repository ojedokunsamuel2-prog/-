# Payment Update Notification Studio — Demo

A responsive front-end prototype for composing independently branded customer payment updates.

## Run locally
Open `index.html` in a modern browser. No build tools are required.

## Included
- Responsive notification composer
- International provider selector and provider-specific initials badge
- Email and SMS previews
- Currency, recipient, amount, reference, status and note fields
- Session-only preview activity list
- Clear disclosure that notifications are independently sent by your business

## Important limitations
This is a front-end demo. It does not send email or SMS, connect to bank accounts, process payments, or verify transactions. It must not be used to represent a payment as received when it has not been independently verified.

Provider initials are visual placeholders, not official logos. Before production, use approved brand assets and follow each provider's trademark/brand-use rules. Keep the provider identity separate from your own sender identity.

## Production architecture
1. Front end hosted over HTTPS.
2. Authenticated admin dashboard and role-based access.
3. Supabase database and Edge Functions (or equivalent secure backend).
4. Transactional email provider with a verified sending domain.
5. SMS provider with country/carrier coverage and opt-out handling.
6. Payment status sourced from trusted provider webhooks or independently checked transaction records. Never trust a status submitted by the browser.
7. Audit log, rate limits, abuse monitoring, consent/privacy controls and retention policy.
8. Templates that clearly identify your business as the sender and state that the message is not issued by the bank/payment provider.

## Before launch
Replace “Beast Philanthropy” with your legal business/brand identity, upload approved provider logos, configure email/SMS credentials only on the server, and complete security, privacy and compliance reviews.


Branding note: the supplied Beast Philanthropy logo is included as `beast-philanthropy-logo.jpg`. Use this identity in a live deployment only within the scope of the authorization you confirmed. Keep all provider/bank names clearly identified as selected payment providers, not as the sender.
