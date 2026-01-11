import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function ScanResultScreen({ route, navigation }) {
  const { id } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Scanned song ID</Text>
      <Text style={styles.value}>{id ?? "Unknown"}</Text>

      <Pressable
        style={styles.button}
        onPress={() => navigation.replace("Scanner")}
      >
        <Text style={styles.buttonText}>Scan another</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "600",
  },
  value: {
    fontSize: 42,
    fontWeight: "700",
    marginBottom: 20,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#007aff",
    marginBottom: 10,
    alignItems: "center",
  },
  secondary: {
    backgroundColor: "#555",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
