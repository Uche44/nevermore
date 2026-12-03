# Requirements: Booking flow

Viewing request form with zod validation, saved to localStorage, and a confirmation card. Reference: `design/nevermore_estates_booking_confirmation_404_chamber`.

Status: **draft, awaiting approval** (build order 5 of 10).

## Form

1. THE SYSTEM SHALL collect name, email, viewing date, party size (1 to 6) and a required acknowledgment checkbox.
2. WHEN a field is invalid THE SYSTEM SHALL show an in-character, specific message next to it and move focus to the first invalid field on submit.
3. WHEN the date is in the past THE SYSTEM SHALL reject it.

## Confirmation

4. WHEN the form is valid THE SYSTEM SHALL save the booking to localStorage and show the confirmation card: "Your viewing is scheduled. We will be there. So will they."
5. THE SYSTEM SHALL show dossier reference, property, date/hour, party size and a ghost greeter on the card.
6. WHEN the page reloads THE SYSTEM SHALL still show the saved booking from localStorage at /bookings/:ref.

## Accessibility

7. THE SYSTEM SHALL label every field, announce errors with aria-live, and be fully keyboard operable.

