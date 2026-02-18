import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import ReviewsScreen from './src/screens/ReviewsScreen';

/**
 * Main App component
 * Sets up navigation between screens
 */

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: '' }}
        />
        <Stack.Screen 
          name="Reviews" 
          component={ReviewsScreen} 
          options={{ title: 'Reviews' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}