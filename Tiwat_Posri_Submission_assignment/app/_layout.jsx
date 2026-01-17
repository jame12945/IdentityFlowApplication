import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { Provider } from "react-redux";
import { store } from "../src/store/authSlice";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="splash" />
        <Stack.Screen name="language" />
        <Stack.Screen name="terms" />
        <Stack.Screen name="login" />
        <Stack.Screen name="forgot-password" />
        <Stack.Screen name="reset-password" />
        <Stack.Screen name="otp" />
        <Stack.Screen name="pin" />
        <Stack.Screen name="otp-confirm" />
        <Stack.Screen name="finger-print" />
      </Stack>
      <StatusBar style="auto" />
    </Provider>
  );
}
