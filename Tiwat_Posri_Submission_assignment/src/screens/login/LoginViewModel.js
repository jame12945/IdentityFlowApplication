// src/screens/login/LoginViewModel.js
import { useRouter } from "expo-router";
import { useState } from "react";

export const useLoginViewModel = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    if (username && password) {
      router.push("/otp");
    } else {
      router.push("/otp");
      // alert("กรุณากรอกข้อมูลให้ครบถ้วน");
    }
  };

  const handleForgotPassword = () => {
    router.push("/forgot-password");
  };

  const handleRegister = () => {
    alert("ระบบกำลังพาท่านไปหน้าสมัครสมาชิก");
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    rememberMe,
    setRememberMe,
    handleLogin,
    handleForgotPassword,
    handleRegister,
  };
};
