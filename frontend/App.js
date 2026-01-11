import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import QrScannerScreen from "./src/screens/QrScanner";
import ScanResultScreen from "./src/screens/ScanResult";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Home" }}
        />
        <Stack.Screen
          name="Scanner"
          component={QrScannerScreen}
          options={{ title: "Scanner" }}
        />
        <Stack.Screen
          name="Result"
          component={ScanResultScreen}
          options={{ title: "Result" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
