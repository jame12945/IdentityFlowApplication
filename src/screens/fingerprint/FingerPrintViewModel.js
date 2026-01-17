// src/screens/auth/TouchIdViewModel.js
import { useRouter } from "expo-router";

export const useTouchIdViewModel = () => {
  const router = useRouter();

  const handleSetupFingerprint = () => {
    alert("ระบบกำลังเรียกใช้ Touch ID / Face ID");
  };

  const handleSkip = () => {
    router.push("/pin?mode=login");
  };

  return {
    handleSetupFingerprint,
    handleSkip,
  };
};
