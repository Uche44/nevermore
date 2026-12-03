# Design: Booking flow

## Components
`BookingForm`, `FormField`, `ConfirmationCard`, `ViewingPage` (route `/viewing`), reused as `BookingPanel` on the detail page.
Validation by `ViewingInputSchema`. Hour slots: fixed list of in-character hours (e.g. "Midnight Sharp").
The confirmation uses `Ghost` with a mischievous idle.
