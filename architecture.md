# Melange POS: System Architecture

## Tech Stack

- **Framework**: Next.js (App Router).
- **Styling**: Tailwind CSS.
- **Icons**: Lucide-React.
- **Typography**: Montserrat (Headings) and Sora (Live Data).

## Directory Structure

- `/app`: Main page routes (Dashboard, Operations Hub, etc.).
- `/components/ui`: Atomic UI elements.
- `/components/checkout`: Logic for the standardized two-column modal.
- `/public/screens`: High-fidelity design references.

## Core Workflow

1. **Operations Hub**: The main workstation for both selling and inventory management.
2. **Checkout Trigger**: Clicking 'Proceed to Checkout' opens the dynamic overlay.
3. **Dynamic States**: Cash Selection -> Processing (M-Pesa/Card) -> Success Message.
