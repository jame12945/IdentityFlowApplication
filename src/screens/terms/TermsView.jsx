import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../theme/Color";
import { useTermsViewModel } from "./TermsViewModel";

const TermsView = () => {
  const { handleAccept, handleDecline, handleGoBack } = useTermsViewModel();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <MaterialCommunityIcons name="arrow-left" size={30} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}></Text>
      </View>

      <ScrollView style={styles.contentContainer}>
        <View style={styles.termsContainer}>
          <MaterialCommunityIcons
            name="file-document-outline"
            size={32}
            color={Colors.primary}
          />
          <Text style={styles.termsTopicText}>เงื่อนไขการใช้บริการ</Text>
        </View>

        {/* <Text style={styles.contentText}>{termsContent}</Text> */}
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.declineButton} onPress={handleDecline}>
          <Text style={styles.declineButtonText}>ปฎิเสธ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.acceptButton, { backgroundColor: Colors.primary }]}
          onPress={handleAccept}
        >
          <Text style={styles.acceptButtonText}>ยอมรับ</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingBottom: "20%",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    alignItems: "start",
    backgroundColor: "#eeecec",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  contentContainer: {
    flex: 1,
    padding: 20,
  },
  contentText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#333",
  },
  footer: {
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    justifyContent: "space-between",
  },
  declineButton: {
    flex: 1,
    padding: 15,
    marginRight: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  declineButtonText: {
    color: Colors.primary,
    textAlign: "center",
    fontWeight: "bold",
  },
  termsContainer: {
    flexDirection: "row",
    paddingBottom: 20,
    borderColor: "#ccc",
    borderBottomWidth: 1,
  },
  termsTopicText: { fontSize: 22, fontWeight: "bold", paddingLeft: 10 },
  acceptButton: { flex: 1, padding: 15, marginLeft: 10 },
  acceptButtonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  backButton: { padding: 20 },
});

export default TermsView;
