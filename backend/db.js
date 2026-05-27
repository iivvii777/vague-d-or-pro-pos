const orders = [];

function saveOrder(order) {
  orders.unshift({ id: `${Date.now()}`, ...order });
  return orders[0];
}

function getOrders() {
  return orders;
}

module.exports = { saveOrder, getOrders };
