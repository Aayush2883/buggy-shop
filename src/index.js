const cart = require('./cart');
const { Inventory } = require('./inventory');
const dates = require('./dates');

module.exports = { ...cart, Inventory, ...dates };
