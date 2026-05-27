import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './navigation/RootNavigator';
import { OrdersProvider } from './services/OrdersContext';

export default function App() {
  return (
    <OrdersProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </OrdersProvider>
  );
}
