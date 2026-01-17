// src/screens/pin/PinView.js
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TouchIdModal from "../../components/TouchIdModal";
import { Colors } from "../../theme/Color";
import { usePinViewModel } from "./PinViewModel";

const PinView = () => {
  const {
    pin,
    step,
    isLoginMode,
    handlePressNumber,
    handleRemove,
    showTouchIdAlert,
    isModalVisible,
    setIsModalVisible,
  } = usePinViewModel();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {step === 0 && !isLoginMode
            ? "ตั้งรหัส PIN CODE"
            : !isLoginMode
            ? "ยืนยันรหัส PIN"
            : "กรุณากรอกรหัส PIN"}
        </Text>

        <View style={styles.dotsContainer}>
          {[...Array(6)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i < pin.length ? Colors.primary : "transparent",
                },
                { borderColor: Colors.primary },
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.keypad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, "fingerprint", 0, "back"].map(
          (item, index) => {
            if (item === "") return <View key={index} style={styles.key} />;
            if (item === "fingerprint") {
              if (!isLoginMode)
                return (
                  <View
                    key={index}
                    style={[styles.keyButton, { borderOpacity: 0 }]}
                  />
                );

              return (
                <TouchableOpacity
                  key={index}
                  style={styles.keyButton}
                  onPress={showTouchIdAlert}
                >
                  <MaterialCommunityIcons
                    name="fingerprint"
                    size={40}
                    color={Colors.primary}
                  />
                </TouchableOpacity>
              );
            }
            if (item === "back") {
              return (
                <TouchableOpacity
                  key={index}
                  style={styles.keyButton}
                  onPress={handleRemove}
                >
                  <MaterialCommunityIcons name="backspace-outline" size={30} />
                </TouchableOpacity>
              );
            }
            return (
              <TouchableOpacity
                key={index}
                style={styles.key}
                onPress={() => handlePressNumber(item)}
              >
                <Text style={styles.keyText}>{item}</Text>
              </TouchableOpacity>
            );
          }
        )}
      </View>
      <View>
        {isLoginMode && <Text style={styles.forgotPinText}>ลืมรหัส PIN ?</Text>}
      </View>
      <TouchIdModal
        visible={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
        }}
        onPassword={() => setIsModalVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  header: { alignItems: "center", marginBottom: 60 },
  title: { fontSize: 18, marginBottom: 20 },
  dotsContainer: { flexDirection: "row" },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginHorizontal: 10,
  },
  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 330,
    justifyContent: "space-between",
  },
  key: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    margin: 12,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: "#000",
  },
  keyButton: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    margin: 10,
  },
  keyText: { fontSize: 28, color: "#333" },
  forgotPinText: {
    marginTop: 30,
    fontSize: 16,
  },
});

export default PinView;
