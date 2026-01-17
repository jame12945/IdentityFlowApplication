import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../theme/Color";
import { useResetPasswordViewModel } from "./ResetPasswordViewModel";

const ResetPasswordView = () => {
  const { handleFinish } = useResetPasswordViewModel();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons
            name="check"
            size={70}
            color={Colors.primary}
          />
        </View>

        <Text style={styles.title}>สำเร็จ</Text>
        <Text style={styles.subtitle}>รีเซ็ตรหัสผ่านของคุณสำเร็จแล้ว</Text>
        <View style={styles.buttonSection}>
          <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
            <Text style={styles.finishButtonText}>ตกลง</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingTop: "10%",
  },
  iconCircle: {
    width: 160,
    height: 160,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 80,
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#333", marginBottom: 15 },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
  },
  buttonSection: { marginTop: 40, width: "100%" },
  finishButton: {
    backgroundColor: Colors.primary,
    height: 55,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  finishButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});

export default ResetPasswordView;
