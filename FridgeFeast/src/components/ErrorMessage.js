import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS } from "../constants/theme";

// Friendly error with an optional "Try again" button
export default function ErrorMessage({ message, onRetry }) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="cloud-offline-outline"
        size={48}
        color={COLORS.textLight}
      />
      <Text style={styles.text}>{message}</Text>
      {onRetry && (
        <TouchableOpacity style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>Try again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: SPACING.lg,
  },
  text: {
    marginTop: SPACING.sm,
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: "center",
  },
  button: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.round,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: "600",
  },
});
