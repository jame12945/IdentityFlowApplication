import { useRouter } from "expo-router";
import { useState } from "react";

export const useLanguageViewModel = (navigation) => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const router = useRouter();
  const handleSelectLanguage = (lang) => {
    setSelectedLanguage(lang);
    router.push("/terms");
  };

  return { handleSelectLanguage };
};
