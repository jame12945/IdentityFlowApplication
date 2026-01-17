import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setSavedPin } from "../../store/authSlice";

export const usePinViewModel = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const mode = useLocalSearchParams();
  const isLoginMode = mode?.mode === "login";
  const [pin, setPin] = useState([]);
  const [firstPin, setFirstPin] = useState([]);
  const [step, setStep] = useState(0);
  const savedPinFromRedux = useSelector((state) => state.auth.savedPin);
  const [isModalVisible, setIsModalVisible] = useState(false);
  useEffect(() => {
    if (isLoginMode) {
      showTouchIdAlert();
    }
  }, [isLoginMode]);
  const showTouchIdAlert = () => {
    setIsModalVisible(true);
  };
  const handlePressNumber = (num) => {
    if (pin.length < 6) {
      const newPin = [...pin, num];
      setPin(newPin);

      if (newPin.length === 6) {
        const enteredPin = newPin.join("");

        if (isLoginMode) {
          if (enteredPin === savedPinFromRedux) {
            Alert.alert("สำเร็จ", "เข้าสู่ระบบแล้ว");
          } else {
            Alert.alert("ผิดพลาด", "รหัส PIN ไม่ถูกต้อง");
            setPin([]);
          }
        } else {
          if (step === 0) {
            setFirstPin(newPin);
            setTimeout(() => {
              setPin([]);
              setStep(1);
            }, 300);
          } else {
            if (enteredPin === firstPin.join("")) {
              dispatch(setSavedPin(enteredPin)); // บันทึกลง Redux
              router.push("/finger-print");
            } else {
              Alert.alert("ผิดพลาด", "รหัส PIN ไม่ตรงกัน");
              setPin([]);
              setStep(0);
            }
          }
        }
      }
    }
  };
  const handleRemove = () => {
    setPin(pin.slice(0, -1));
  };
  return {
    pin,
    step,
    isLoginMode,
    handlePressNumber,
    handleRemove,
    showTouchIdAlert,
    isModalVisible,
    setIsModalVisible,
  };
};
