import { TouchableOpacity, Image, Text, StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS } from "../constants/theme";

// One category tile in the Home screen grid
export default function CategoryCard({ name, image, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image
        source={{ uri: image }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    margin: SPACING.xs,
    padding: SPACING.sm,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 48,
    height: 48,
  },
  name: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
  },
});
