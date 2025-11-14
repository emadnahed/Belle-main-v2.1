import React, { useState, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from '../screens/LoginScreen';
import TabNavigator from './TabNavigator';
import ScreenHeader from '../components/ScreenHeader';
import Subscription from '../screens/Subscription';
import EditProfile from '../screens/EditProfile';
import PreferenceScreen from '../screens/PreferenceScreen';
import PrivacyScreen from '../screens/PrivacyScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import Help from '../screens/Help';
import ChatConversationScreen from '../screens/ChatConversationScreen';
import RequestReviewScreen from '../screens/RequestReviewScreen';

// Developed by https://github.com/emadnahed

const Stack = createStackNavigator();

export const CallContext = createContext();

export const useCallContext = () => {
  const context = useContext(CallContext);
  if (!context) {
    throw new Error('useCallContext must be used within a CallProvider');
  }
  return context;
};

export default function AppNavigator() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isInCall, setIsInCall] = useState(false);

  return (
    <CallContext.Provider value={{ isInCall, setIsInCall }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isAuthenticated ? (
            <>
              <Stack.Screen name="Main" component={TabNavigator} />
              <Stack.Screen name="Subscription" component={Subscription} />
              <Stack.Screen name="EditProfile" component={EditProfile} />
              <Stack.Screen name="PreferenceScreen" component={PreferenceScreen} />
              <Stack.Screen name="PrivacyScreen" component={PrivacyScreen} />
              <Stack.Screen name="NotificationsScreen" component={NotificationsScreen} />
              <Stack.Screen name="Help" component={Help} />
              <Stack.Screen
                name="ChatConversation"
                component={ChatConversationScreen}
                options={{
                  headerShown: false
                }}
              />
              <Stack.Screen
                name="RequestReview"
                component={RequestReviewScreen}
                options={{
                  headerShown: false
                }}
              />
            </>
          ) : (
            <Stack.Screen name="Login" component={LoginScreen} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </CallContext.Provider>
  );
}
