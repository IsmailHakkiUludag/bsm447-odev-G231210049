import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import ListScreen from './src/screens/ListScreen';
import SavedScreen from './src/screens/SavedScreen';
import DetailScreen from './src/screens/DetailScreen';

const AnaYigin = createNativeStackNavigator();
const Sekmeler = createBottomTabNavigator();

function SekmeliEkranlar() {
  return (
    <Sekmeler.Navigator screenOptions={{ tabBarActiveTintColor: '#2f5d50' }}>
      <Sekmeler.Screen
        name="Sorular"
        component={ListScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Sekmeler.Screen
        name="Tekrar edeceğim sorular"
        component={SavedScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark-outline" size={size} color={color} />
          ),
        }}
      />
    </Sekmeler.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <AnaYigin.Navigator>
        <AnaYigin.Screen
          name="Ana"
          component={SekmeliEkranlar}
          options={{ headerShown: false }}
        />
        <AnaYigin.Screen name="Detay" component={DetailScreen} />
      </AnaYigin.Navigator>
      <StatusBar style="dark" />
    </NavigationContainer>
  );
}
