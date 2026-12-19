# Changelog

## 0.1.2 (2026-12-19)

Pins API version `2026-11-13`.

**Operations changed**
- `POST /v1/payment_sessions` (payment_sessions_create)

**Types changed**
- `PaymentSession`

## 0.1.1 (2026-12-19)

Pins API version `2026-11-13`.

**Operations changed**
- `POST /v1/applications/{id}/accept` (applications_accept)
- `POST /v1/applications/{id}/cancel` (applications_cancel)
- `POST /v1/applications/{id}/applicants/{applicantId}/mark_paid` (applications_mark_applicant_paid)
- `POST /v1/applications/{id}/progress` (applications_progress)
- `POST /v1/owner_payouts/{id}/mark_paid` (owner_payouts_mark_paid)
- `POST /v1/renewal_intents/{id}/complete` (renewal_intents_complete)
- `POST /v1/transactions/{id}/cancel` (transactions_cancel)
- `POST /v1/transactions/{id}/terminal_handoff` (transactions_terminal_handoff)
- `POST /v1/transfers/{id}` (transfers_update)
