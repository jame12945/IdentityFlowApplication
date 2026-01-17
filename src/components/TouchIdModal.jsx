import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TouchIdModal = ({ visible, onCancel, onPassword }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* ส่วนไอคอนลายนิ้วมือสีแดง */}
          <MaterialCommunityIcons
            name="fingerprint"
            size={60}
            color="#E57373"
          />

          <Text style={styles.title}>
            Touch ID for {"\n"}
            {'"CGS Application"'}
          </Text>
          <Text style={styles.subTitle}>
            เข้าใช้งานด้วย Touch ID หรือ{"\n"}ยกเลิกเพื่อกลับไปใช้รหัส PIN
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={onPassword}>
              <Text style={[styles.buttonText, { color: "#4A90E2" }]}>
                Enter Password
              </Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.button} onPress={onCancel}>
              <Text style={[styles.buttonText, { color: "#4A90E2" }]}>
                ยกเลิก
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: 280,
    height: 280,
    backgroundColor: "white",
    borderRadius: 15,
    paddingTop: 10,
    alignItems: "center",
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 4,
  },
  subTitle: {
    fontSize: 13,
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 20,
    color: "#333",
  },
  buttonContainer: {
    width: "100%",
    marginTop: 15,
    borderTopWidth: 0.5,
    borderColor: "#ccc",
  },
  button: { paddingVertical: 12, alignItems: "center" },
  buttonText: { fontSize: 17 },
  divider: { height: 0.5, backgroundColor: "#ccc", width: "100%" },
});

export default TouchIdModal;
