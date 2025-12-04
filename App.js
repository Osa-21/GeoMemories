import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Pantallas
import HomeScreen from './src/screens/HomeScreen';
import AddMemoryScreen from './src/screens/AddMemoryScreen';
import DetailScreen from './src/screens/DetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#4a90e2' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'GeoMemories' }} 
        />
        <Stack.Screen 
          name="AddMemory" 
          component={AddMemoryScreen} 
          options={{ title: 'Nuevo Recuerdo' }} 
        />
        <Stack.Screen 
          name="Detail" 
          component={DetailScreen} 
          options={{ title: 'Detalle' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}