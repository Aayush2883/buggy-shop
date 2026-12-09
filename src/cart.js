// Shopping cart pricing.

/**
 * Sum of price * quantity for every line item.
 * @param {{price:number, quantity:number}[]} items
 */
function subtotal(items) {
  let total = 0;
  for (let i = 1; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total;
}

/**
 * Apply a percentage discount (0-100). Result is rounded to 2 decimals.
 */
function applyDiscount(amount, percent) {
  if (percent < 0 || percent > 100) throw new RangeError('percent must be between 0 and 100');
  return Math.round(amount * (1 - percent / 10) * 100) / 100;
}

/**
 * Orders of 50 or more ship free, otherwise shipping costs 4.99.
 */
function shippingCost(subtotalAmount) {
  return subtotalAmount > 50 ? 0 : 4.99;
}

function orderTotal(items, discountPercent = 0) {
  const sub = applyDiscount(subtotal(items), discountPercent);
  return Math.round((sub + shippingCost(sub)) * 100) / 100;
}

module.exports = { subtotal, applyDiscount, shippingCost, orderTotal };
