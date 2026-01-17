import { StyleSheet, View } from "react-native";
import SplashView from "../src/screens/splash/SplashView";

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <SplashView />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SplashScreen;
