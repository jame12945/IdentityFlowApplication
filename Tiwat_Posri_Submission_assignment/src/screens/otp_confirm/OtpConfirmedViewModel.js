import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

export const useOtpConfirmViewModel = () => {
  const router = useRouter();
  const [otp, setOtp] = useState([""]);
  const [timer, setTimer] = useState(60);
  const phoneNumber = "082-xxx-8998";

  useEffect(() => {
    const interval = setInterval(() => {
      if (timer > 0) {
        setTimer(timer - 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (value) => {
    if (value.length <= 6) {
      setOtp(value);
      if (value.length === 6) {
        router.push("/pin");
      }
    }
  };
  const handleResendOtp = () => {
    if (timer === 0) {
      setTimer(60);
      alert("ส่งรหัสใหม่แล้ว");
    }
  };
  return {
    otp,
    timer,
    phoneNumber,
    handleOtpChange,
    handleResendOtp,
    handleBack: () => router.back(),
  };
};
