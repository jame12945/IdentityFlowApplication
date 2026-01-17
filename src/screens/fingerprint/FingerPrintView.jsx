import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../theme/Color";
import { useTouchIdViewModel } from "./FingerPrintViewModel";

const TouchIdView = () => {
  const { handleSetupFingerprint, handleSkip } = useTouchIdViewModel();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Touch ID</Text>
        <Text style={styles.subtitle}>
          ตั้งค่าล็อคอินด้วยลายนิ้วมือ{"\n"}เพื่อการเข้าถึงที่รวดเร็วขึ้น
        </Text>

        <View style={styles.imageContainer}>
          <View style={styles.fingerprintCircle}>
            <MaterialCommunityIcons
              name="fingerprint"
              size={100}
              color={Colors.primary}
            />
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.setupButton}
          onPress={handleSetupFingerprint}
        >
          <Text style={styles.setupButtonText}>ตั้งค่าลายนิ้วมือ</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>ข้าม</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { flex: 1, paddingHorizontal: 30, paddingTop: "16%" },
  title: { fontSize: 24, fontWeight: "bold", color: "#000", marginBottom: 20 },
  subtitle: { fontSize: 18, color: "#333", lineHeight: 26 },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 100,
  },
  fingerprintCircle: {
    width: 110,
    height: 110,
    borderRadius: 75,
    backgroundColor: "#fff",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  footer: { paddingHorizontal: 20, paddingBottom: 100 },
  setupButton: {
    backgroundColor: Colors.primary,
    height: 55,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  setupButtonText: { color: "#fff", fontSize: 18, fontWeight: 400 },
  skipButton: { alignItems: "center", padding: 10 },
  skipButtonText: { color: Colors.primary, fontSize: 18, fontWeight: 400 },
});

export default TouchIdView;
