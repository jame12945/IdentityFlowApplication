import { useRouter } from "expo-router";

export const useTermsViewModel = () => {
  const router = useRouter();
  const handleAccept = () => {
    router.push("/login");
  };
  const handleDecline = () => {
    router.back();
  };
  const handleGoBack = () => {
    router.back();
  };
  return {
    handleAccept,
    handleDecline,
    handleGoBack,
    termsContent:
      "เงื่อนไขการใช้บริการ...\n1. ผู้ใช้ต้องมีอายุ 18 ปีขึ้นไป...\n2. ข้อมูลของคุณจะถูกเก็บเป็นความลับ...",
  };
};
