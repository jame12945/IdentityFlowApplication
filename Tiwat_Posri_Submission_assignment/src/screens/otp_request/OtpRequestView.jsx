import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../theme/Color";
import { useOTPRequestViewModel } from "./OtpRequestViewModel";

const OtpRequestView = () => {
  const { phoneNumber, handleRequestOTP, handleGoBack } =
    useOTPRequestViewModel();
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
        <MaterialCommunityIcons name="arrow-left" size={30} color="black" />
      </TouchableOpacity>
      <View style={styles.content}>
        <Image
          source={require("../../assets/otp-request Background Removed.png")}
          style={styles.imageStyle}
          resizeMode="contain"
        />

        <Text style={styles.title}>OTP จะถูกส่งไปที่เบอร์โทรศัพท์</Text>
        <Text style={styles.phoneText}>{phoneNumber}</Text>
        <TouchableOpacity
          style={[styles.otpButton, { backgroundColor: Colors.primary }]}
          onPress={handleRequestOTP}
        >
          <Text style={styles.otpButtonText}>ขอรหัส OTP</Text>
        </TouchableOpacity>
        <Text style={styles.footerText}>
          กรณีเบอร์โทรศัพท์ไม่ถูกต้องกรุณาติดต่อเบอร์ 02-XXX-XXXX
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backButton: { padding: 20 },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingBottom: "40%",
  },
  icon: { marginBottom: 40 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  phoneText: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 50,
    color: Colors.primary,
  },
  otpButton: {
    width: "100%",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  otpButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  imageStyle: {
    width: 80,
    height: 140,
  },
  footerText: { color: "#999", fontSize: 12, textAlign: "center" },
});

export default OtpRequestView;
