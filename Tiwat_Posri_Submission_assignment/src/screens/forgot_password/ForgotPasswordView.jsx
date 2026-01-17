import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../theme/Color";
import { useForgotPasswordViewModel } from "./ForgotPasswordViewModel";

const ForgotPasswordView = () => {
  const { emailOrPhone, setEmailOrPhone, handleSubmit, handleBack } =
    useForgotPasswordViewModel();

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="black" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>ลืมรหัสผ่าน?</Text>
        <Text style={styles.subtitle}>
          กรุณากรอกเบอร์โทรศัพท์ที่{"\n"}ลงทะเบียนไว้
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="อีเมล / เบอร์โทรศัพท์"
            value={emailOrPhone}
            onChangeText={setEmailOrPhone}
            keyboardType="phone-pad"
          />
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>ส่ง</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  backButton: { padding: 20 },
  content: { paddingHorizontal: 30, flex: 1 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#666", lineHeight: 22, marginBottom: 40 },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: "500", marginBottom: 10, color: "#333" },
  input: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    fontSize: 18,
    paddingVertical: 10,
    color: "#000",
  },
  footer: { paddingHorizontal: 20, paddingBottom: 40 },
  submitButton: {
    backgroundColor: Colors.primary,
    width: "96%",
    height: 55,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 30,
  },
  submitButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});

export default ForgotPasswordView;
