# buggy-shop

Demo repository for VeriCode with deliberately planted bugs:

| File | Bug |
| --- | --- |
| `src/cart.js` | `subtotal` skips the first item (loop starts at 1) |
| `src/cart.js` | `applyDiscount` divides by 10 instead of 100 |
| `src/cart.js` | `shippingCost` charges shipping at exactly 50 (`>` instead of `>=`) |
| `src/validators.js` | `isStrongPassword` rejects 8-character passwords (`>` instead of `>=`) |
| `src/validators.js` | `normaliseUsername` only replaces the first space |
| `src/inventory.js` | `remove` allows stock to go negative (`have + 1`) |
