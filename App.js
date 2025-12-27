import React from "react";
import { StyleSheet, StatusBar } from "react-native";
import HomeScreen from "./src/modules/HomeScreen/HomeScreen";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Store from "./src/modules/Store/Store";
import ProductDetails from "./src/modules/ProductDetails/ProductDetails";
import Cart from "./src/modules/Cart/Cart";
import BottomDrawer from "./src/modules/BottomDrawer/BottomDrawer";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Store" component={Store} />
        <Stack.Screen name="Details" component={ProductDetails} />
        <Stack.Screen name="Cart" component={Cart} />
        <Stack.Screen name="Bottom" component={BottomDrawer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 200,
    height: 200,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "flex-end",
    borderRadius: 20,
    padding: 20,
    shadowColor: "black",
    shadowOffset: {
      width: 10,
      height: 10,
    },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 10,
  },
});
