# Melange POS: AI Behavioral Guardrails

## Rule 1: Sidebar Hierarchy

- The persistent sidebar must always place 'Settings' directly above 'Logout' in the bottom section.

## Rule 2: Checkout Modal Structure

- All checkout states (M-Pesa, Card, Cash) must follow the two-column structure of 'Checkout-Main.png'.
- **Left Panel**: Always displays the Order Summary (Sora font).
- **Right Panel**: Always displays the dynamic payment interaction.
- Content from 'Checkout-A' and 'Checkout-B' must be injected into this structure, NOT rendered as standalone centered modals.

## Rule 3: M-Pesa Flow

- When M-Pesa is selected, clicking "Send Prompt" must trigger a 5-second placeholder animation (loading dots) before showing the Success screen.

## Rule 4: Backdrop Logic

- All overlays must use a 10px Gaussian blur on the background layer to maintain focus on the modal.
