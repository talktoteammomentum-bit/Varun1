import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList, MainTabParamList } from './src/types';
import { theme } from './src/theme';

// Auth & Flow Screens
import AuthScreen from './src/screens/AuthScreen';
import ChooseSystemScreen from './src/screens/ChooseSystemScreen';
import SystemOptionsScreen from './src/screens/SystemOptionsScreen';
import FeasibilityFormScreen from './src/screens/FeasibilityFormScreen';
import CostEstimationScreen from './src/screens/CostEstimationScreen';
import BasicResultScreen from './src/screens/BasicResultScreen';
import BookAppointmentScreen from './src/screens/BookAppointmentScreen';
import ConnectHardwareScreen from './src/screens/ConnectHardwareScreen';

// Tab Screens
import DashboardScreen from './src/screens/DashboardScreen';
import AnalysisScreen from './src/screens/AnalysisScreen';
import ChatbotScreen from './src/screens/ChatbotScreen';
import ProfileScreen from './src/screens/ProfileScreen';
// Removed DebugScreen - not using Firebase


const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Main Tab Navigator
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Analysis') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'Chatbot') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.gray[400],
        tabBarStyle: {
          backgroundColor: theme.colors.white,
          borderTopColor: theme.colors.gray[200],
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Analysis" component={AnalysisScreen} />
      <Tab.Screen name="Chatbot" component={ChatbotScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#0D47A1" />
        <Stack.Navigator
          initialRouteName="Auth"
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: 'white' },
          }}
        >
          <Stack.Screen name="Auth" component={AuthScreen} />
          <Stack.Screen name="ChooseSystem" component={ChooseSystemScreen} />
          <Stack.Screen name="SystemOptions" component={SystemOptionsScreen} />
          <Stack.Screen name="FeasibilityForm" component={FeasibilityFormScreen} />
          <Stack.Screen name="CostEstimation" component={CostEstimationScreen} />
          <Stack.Screen name="BasicResult" component={BasicResultScreen} />
                  <Stack.Screen name="BookAppointment" component={BookAppointmentScreen} />
                  <Stack.Screen name="ConnectHardware" component={ConnectHardwareScreen} />
                  {/* Removed Debug screen */}
                  <Stack.Screen name="MainTabs" component={MainTabNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
