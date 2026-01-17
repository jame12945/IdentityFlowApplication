import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../theme/Color";
import { useLoginViewModel } from "./LoginViewModel";

const LoginView = () => {
  const {
    username,
    setUsername,
    password,
    setPassword,
    handleLogin,
    handleForgotPassword,
    handleRegister,
  } = useLoginViewModel();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="ชื่อผู้ใช้งาน"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="รหัสผ่าน"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* ปุ่มลืมรหัสผ่าน */}
        <TouchableOpacity
          onPress={handleForgotPassword}
          style={styles.forgotBtn}
        >
          <Text style={styles.forgotText}>ลืมรหัสผ่าน?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.loginButton, { backgroundColor: Colors.primary }]}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>เข้าสู่ระบบ</Text>
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <View style={styles.line} />
          <Text style={styles.registerText}>ไม่มีบัญชีผู้ใช้</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity
          style={[styles.registerButton, { backgroundColor: "#fff" }]}
          onPress={handleRegister}
        >
          <Text style={styles.registerButtonText}>
            เปิดบัญชีเพื่อลงทะเบียนบัญชีผู้ใช้
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", justifyContent: "center" },
  form: { padding: 30 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingVertical: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  forgotBtn: { alignSelf: "flex-end", marginBottom: 30 },
  forgotText: { color: "#666" },
  loginButton: { padding: 15, borderRadius: 8, alignItems: "center" },
  loginButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  registerButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#fff",
    marginTop: 40,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  registerButtonText: {
    fontSize: 18,
    fontWeight: "400",
    color: Colors.primary,
    backgroundColor: "#fff",
  },
  registerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
  },
  line: { flex: 1, height: 1, backgroundColor: "#eee" },
  registerText: { marginHorizontal: 10, color: "#999" },
});

export default LoginView;
