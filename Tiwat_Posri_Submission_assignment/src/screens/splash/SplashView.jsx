import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Colors } from "../../theme/Color";
import { useSplashViewModel } from "./SplashViewModel";

const SplashView = () => {
  const { handlePressScreen } = useSplashViewModel();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePressScreen}
      activeOpacity={1}
    >
      <View style={styles.content}></View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  debugText: {
    color: "white",
    fontSize: 14,
    opacity: 0.5,
  },
});

export default SplashView;
