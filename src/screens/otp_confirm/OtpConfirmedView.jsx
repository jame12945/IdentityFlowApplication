import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../theme/Color";
import { useOtpConfirmViewModel } from "./OtpConfirmedViewModel";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const OtpConfirmView = () => {
  const {
    otp,
    timer,
    phoneNumber,
    handleOtpChange,
    handleBack,
    handleResendOtp,
  } = useOtpConfirmViewModel();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="black" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>ยืนยันตัวตน</Text>
        <Text style={styles.subtitle}>
          กรุณากรอกรหัสยืนยันที่เราได้ส่งให้คุณ
        </Text>
        <Text style={styles.phoneText}>{phoneNumber}</Text>

        <View style={styles.otpContainer}>
          {[...Array(6)].map((_, i) => (
            <View key={i} style={[styles.otpBox]}>
              <Text style={styles.otpChar}>{otp[i] || ""}</Text>
            </View>
          ))}
          <TextInput
            style={styles.hiddenInput}
            value={otp}
            onChangeText={handleOtpChange}
            keyboardType="number-pad"
            maxLength={6}
            autoFocus={true}
          />
        </View>

        <View style={styles.resendContainer}>
          <Text style={styles.noCodeText}>หากคุณไม่ได้รับรหัส?</Text>
          <TouchableOpacity onPress={handleResendOtp} disabled={timer > 0}>
            <Text style={[styles.resendText]}>
              ส่งรหัสใหม่ {timer > 0 ? `(${timer})` : ""}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backButton: { padding: 20 },
  content: { paddingHorizontal: 30 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#666" },
  phoneText: { fontSize: 16, color: "#666", marginBottom: 40 },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 50,
    position: "relative",
    height: 50,
  },
  otpBox: {
    width: 45,
    height: 50,
    borderBottomWidth: 2,
    borderBottomColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
  },
  otpChar: { fontSize: 24, fontWeight: 400 },
  hiddenInput: {
    position: "absolute",
    width: "100%",
    height: "100%",
    opacity: 0,
    zIndex: 10,
  },
  resendContainer: { alignItems: "center", marginTop: "30%" },
  noCodeText: { color: "#666", marginBottom: 5 },
  resendText: { fontSize: 16, fontWeight: "bold", color: Colors.primary },
});

export default OtpConfirmView;
