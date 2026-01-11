import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Haptics from "expo-haptics";

const HITSTER_PREFIX = "https://app.hitsternordics.com/resources/songs/";

const extractHitsterSongId = (value) => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith(HITSTER_PREFIX)) return null;
  const id = trimmed.slice(HITSTER_PREFIX.length);
  if (!/^\d+$/.test(id)) return null;
  return id;
};

export default function QrScannerScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isScanningEnabled, setIsScanningEnabled] = useState(true);

  useEffect(() => {
    if (!permission) return;
    if (permission.status === "undetermined") requestPermission();
  }, [permission, requestPermission]);

  const scanningHandler = useMemo(() => {
    if (!isCameraReady || !isScanningEnabled) return undefined;
    return async ({ data }) => {
      setIsScanningEnabled(false);

      const songId = extractHitsterSongId(data);

      if (!songId) return;
      try {
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Success
        );
      } catch {}
      navigation.replace("Result", { id: songId });
    };
  }, [isCameraReady, isScanningEnabled, navigation]);

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.text}>Loading camera permissions...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Camera permission required</Text>
        <Text style={styles.text}>Enable camera access to scan QR codes.</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant permission</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        onCameraReady={() => setIsCameraReady(true)}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={scanningHandler}
      />

      <View style={styles.overlay}>
        <Text style={styles.overlayTitle}>Scan a QR code</Text>
        <View style={styles.frame} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    width: 260,
    height: 260,
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 12,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: "#000",
  },
  text: {
    fontSize: 14,
    textAlign: "center",
    color: "#444",
    marginBottom: 12,
  },
  overlayTitle: {
    position: "absolute",
    top: 80,
    fontSize: 18,
    color: "#fff",
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#007AFF",
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
