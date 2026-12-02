import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import { COLORS, SPACING } from "../constants/theme";

// Shown in the middle of the screen while data is loading
export default function LoadingSpinner({ message = "Loading..." }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },
  text: {
    marginTop: SPACING.sm,
    fontSize: 15,
    color: COLORS.textLight,
  },
});
