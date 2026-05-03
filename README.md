# Melange POS System

A modern Point of Sale system built with Next.js, featuring a terracotta-themed design and standardized checkout workflows.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide-React
- **Typography**: Montserrat (Headings) and Sora (Live Data)

## Design System

- **Theme**: Terracotta identity
- **Primary Color**: Nutmeg (#673400)
- **Accent Color**: Gold (#FFD700)
- **Success Color**: Forest Green (#4CAF50)
- **Background**: 135-degree gradient from #FCF8F5 to #F0EAE6

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app              # Main page routes
/components/ui    # Atomic UI elements
/components/checkout # Checkout modal logic
/public/screens   # Design references
```

## Key Features

- **Persistent Sidebar**: Navigation with Settings positioned above Logout
- **Two-Column Checkout**: Standardized layout for all payment methods
- **Typography Rules**: Montserrat for labels, Sora for numerical data
- **Numerical Formatting**: Raw values only (no currency symbols)

## Architecture Rules

1. All checkout screens follow the two-column structure from Checkout-Main.png
2. M-Pesa flow includes 5-second loading animation after "Send Prompt"
3. All overlays use 10px Gaussian blur on background
4. Settings icon is always positioned above Logout in sidebar
