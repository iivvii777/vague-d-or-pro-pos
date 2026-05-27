import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import ServerScreen from '../screens/ServerScreen';
import KitchenScreen from '../screens/KitchenScreen';
import BarScreen from '../screens/BarScreen';
import CashierScreen from '../screens/CashierScreen';
import { colors } from '../components/Theme';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.gold,
        contentStyle: { backgroundColor: colors.background }
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Serveur" component={ServerScreen} />
      <Stack.Screen name="Cuisine" component={KitchenScreen} />
      <Stack.Screen name="Bar" component={BarScreen} />
      <Stack.Screen name="Caisse" component={CashierScreen} />
    </Stack.Navigator>
  );
}
