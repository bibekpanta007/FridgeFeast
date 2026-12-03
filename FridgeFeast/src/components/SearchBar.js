import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS } from "../constants/theme";

const MODES = [
  { key: "ingredient", label: "By ingredient" },
  { key: "name", label: "By meal name" },
];

// Search input with a toggle to search by ingredient or by meal name
export default function SearchBar({
  value,
  onChangeText,
  onSubmit,
  mode,
  onModeChange,
}) {
  const placeholder =
    mode === "ingredient"
      ? "What's in your fridge? (e.g. chicken)"
      : "Search a meal (e.g. pasta)";

  return (
    <View>
      <View style={styles.inputRow}>
        <Ionicons name="search" size={20} color={COLORS.textLight} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textLight}
          returnKeyType="search"
          onSubmitEditing={onSubmit}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {value.length > 0 && (
          <TouchableOpacity onPress={() => onChangeText("")} hitSlop={10}>
            <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.toggleRow}>
        {MODES.map((m) => {
          const active = mode === m.key;
          return (
            <TouchableOpacity
              key={m.key}
              style={[styles.toggle, active && styles.toggleActive]}
              onPress={() => onModeChange(m.key)}
            >
              <Text
                style={[styles.toggleText, active && styles.toggleTextActive]}
              >
                {m.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    height: 48,
  },
  input: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: 16,
    color: COLORS.text,
  },
  toggleRow: {
    flexDirection: "row",
    marginTop: SPACING.sm,
    gap: SPACING.sm,
  },
  toggle: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: "center",
  },
  toggleActive: {
    backgroundColor: COLORS.primary,
  },
  toggleText: {
    color: COLORS.primary,
    fontWeight: "600",
  },
  toggleTextActive: {
    color: COLORS.white,
  },
});
