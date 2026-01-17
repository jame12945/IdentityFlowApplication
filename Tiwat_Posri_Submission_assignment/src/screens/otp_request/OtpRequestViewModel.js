import { useRouter } from "expo-router";

export const useOTPRequestViewModel = () => {
  const router = useRouter();
  const phoneNumber = "082-xxx-8998";

  const handleRequestOTP = () => {
    router.push("/otp-confirm");
  };
  const handleGoBack = () => {
    router.back();
  };
  return {
    phoneNumber,
    handleRequestOTP,
    handleGoBack,
  };
};
