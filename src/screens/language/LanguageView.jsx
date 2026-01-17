import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../theme/Color";
import { useLanguageViewModel } from "./LanguageViewModel";

const LanguageView = ({ navigation }) => {
  const { handleSelectLanguage } = useLanguageViewModel(navigation);

  return (
    <View style={styles.container}>
      <View style={styles.welcomeSection}>
        <Text style={styles.title}>ยินดีต้อนรับ</Text>
        <Text style={styles.subtitle}>กรุณาเลือกภาษา</Text>
      </View>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: Colors.primary }]}
        onPress={() => handleSelectLanguage("EN")}
      >
        <Text style={styles.buttonText}>English</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: Colors.primary }]}
        onPress={() => handleSelectLanguage("TH")}
      >
        <Text style={styles.buttonText}>ไทย</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: Colors.background,
  },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center" },
  subtitle: { fontSize: 16, textAlign: "center", marginBottom: 40 },
  button: { padding: 15, borderRadius: 8, marginBottom: 15 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  welcomeSection: {
    textAlign: "left",
    alignItems: "flex-start",
    paddingBottom: "20%",
  },
});

export default LanguageView;
