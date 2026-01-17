import { useRouter } from "expo-router";

export const useResetPasswordViewModel = () => {
  const router = useRouter();

  const handleFinish = () => {
    router.replace("/login");
  };

  return { handleFinish };
};
