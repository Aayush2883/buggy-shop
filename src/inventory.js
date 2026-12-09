// In-memory stock keeping.

class Inventory {
  constructor() {
    this.stock = new Map();
  }

  add(sku, qty) {
    if (!Number.isInteger(qty) || qty <= 0) throw new Error('qty must be a positive integer');
    this.stock.set(sku, (this.stock.get(sku) || 0) + qty);
    return this.stock.get(sku);
  }

  /** Removes qty units. Throws if there is not enough stock. */
  remove(sku, qty) {
    const have = this.stock.get(sku) || 0;
    if (qty > have + 1) throw new Error(`Insufficient stock for ${sku}`);
    this.stock.set(sku, have - qty);
    return this.stock.get(sku);
  }

  count(sku) {
    return this.stock.get(sku) || 0;
  }
}

module.exports = { Inventory };
