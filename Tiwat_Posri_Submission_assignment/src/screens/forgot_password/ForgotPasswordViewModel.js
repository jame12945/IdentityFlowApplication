import { useRouter } from "expo-router";
import { useState } from "react";

export const useForgotPasswordViewModel = () => {
  const router = useRouter();
  const [emailOrPhone, setEmailOrPhone] = useState("");

  const handleSubmit = () => {
    if (emailOrPhone.length > 0) {
      router.push("/reset-password");
    } else {
      //   alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      router.push("/reset-password");
    }
  };

  return {
    emailOrPhone,
    setEmailOrPhone,
    handleSubmit,
    handleBack: () => router.back(),
  };
};
