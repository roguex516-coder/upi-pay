# UPI Payment App

## Current State
New project with no existing application files.

## Requested Changes (Diff)

### Add
- Full mobile-responsive UPI payment React app with 4 main screens via bottom navigation
- Home screen: user profile card with balance ₹207.27, deposit/withdrawal/commission stats, transaction history list
- Payment screen: UPI payment methods list (PhonePe, Paytm, Mobikwik, Freecharge) with status badges, add UPI button, warning message
- Statistics screen: date display, balance/sell/deposit/commission cards, exchange rate 103 INR/USDT, in-process metrics, commission rate 4%, start selling button
- My/Profile screen: user info, cashback 4% section, balance in USD, reward/pending values, filter tabs, reward claim cards, logout with confirmation dialog
- Bottom navigation bar with Home, Payment, Statistics, My tabs
- All static/demo data

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Generate Motoko backend (minimal, no real auth needed for demo)
2. Build React frontend with 4 screens and bottom navigation
3. Home: profile card (blue gradient), transaction history
4. Payment: UPI methods list with status, warning banner, add button
5. Statistics: metrics cards, exchange rate, in-process, start selling button
6. My: cashback section, reward cards with claim buttons, logout dialog
