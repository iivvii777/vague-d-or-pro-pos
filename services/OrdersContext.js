import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { socket } from './socket';
import { routeOrderItems } from './orderLogic';

const OrdersContext = createContext(null);

export function OrdersProvider({ children }) {
  const [barQueue, setBarQueue] = useState([]);
  const [kitchenQueue, setKitchenQueue] = useState([]);
  const [cashierQueue, setCashierQueue] = useState([]);

  useEffect(() => {
    socket.connect();

    socket.on('order:bar', (order) => setBarQueue((prev) => [order, ...prev]));
    socket.on('order:kitchen', (order) => setKitchenQueue((prev) => [order, ...prev]));
    socket.on('order:cashier', (order) => setCashierQueue((prev) => [order, ...prev]));

    return () => {
      socket.off('order:bar');
      socket.off('order:kitchen');
      socket.off('order:cashier');
      socket.disconnect();
    };
  }, []);

  const sendOrder = ({ table, items }) => {
    const { barItems, kitchenItems, total } = routeOrderItems(items);
    const timestamp = new Date().toISOString();

    if (barItems.length > 0) {
      socket.emit('order:bar', { table, items: barItems, timestamp });
    }

    if (kitchenItems.length > 0) {
      socket.emit('order:kitchen', { table, items: kitchenItems, timestamp });
    }

    socket.emit('order:cashier', { table, total, timestamp });
  };

  const value = useMemo(
    () => ({ barQueue, kitchenQueue, cashierQueue, sendOrder }),
    [barQueue, kitchenQueue, cashierQueue]
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) {
    throw new Error('useOrders doit être utilisé dans OrdersProvider');
  }
  return ctx;
}
