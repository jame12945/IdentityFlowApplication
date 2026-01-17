import { useRouter } from "expo-router";

export const useSplashViewModel = () => {
  const router = useRouter();

  const handlePressScreen = () => {
    console.log("Screen Pressed! Navigating to Language...");
    router.replace("/language");
  };

  return {
    handlePressScreen,
  };
};
