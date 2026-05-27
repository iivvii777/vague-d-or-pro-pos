export function routeOrderItems(items) {
  const barItems = items.filter((item) => item.category === 'boisson');
  const kitchenItems = items.filter((item) => item.category !== 'boisson');
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { barItems, kitchenItems, total };
}
