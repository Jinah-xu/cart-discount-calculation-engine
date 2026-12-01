# Cart Discount Calculation Engine

TypeScript module that applies coupon, on-top and seasonal discount campaigns to a shopping cart in the correct order, with unit tests.

---

# Playtorium Take-Home Assignment - Discount Module

This is a TypeScript-based Discount Module built as part of the engineering interview process at Playtorium.

## Features
- Calculates final price applying `Coupon`, `On Top`, and `Seasonal` campaigns in strict sequential order (`Coupon -> On Top -> Seasonal`).
- Enforces campaign constraint: max 1 campaign per category.
- Supports 20% max discount cap for Point Redemptions.
- Completely type-safe and fully covered by unit tests via Jest.

## Setup & Installation

1. Install dependencies:

npm install

2. Run the main module with sample input (sample-input.json):

npx ts-node src/index.ts

3. Run Unit Tests:

npm test

