import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SignInScreen from './src/screens/SignInScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import CreateEventScreen from './src/screens/Event/CreateEventScreen';
import EditEventScreen from './src/screens/Event/EditEventScreen';
import FavoritesScreen from './src/screens/Event/FavoritesScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SignIn">
        <Stack.Screen name="SignIn" component={SignInScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SignUp" component={SignUpScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Dashboard' }} />
        <Stack.Screen name="CreateEvent" component={CreateEventScreen} options={{ title: 'Create Event' }} />
        <Stack.Screen name="EditEvent" component={EditEventScreen} options={{ title: 'Edit Event' }} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'My Favorites' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
