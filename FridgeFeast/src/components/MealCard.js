import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS } from "../constants/theme";

// One meal row used on the Meal List and Favorites screens.
// The heart only shows when onToggleFavorite is passed in.
export default function MealCard({
  meal,
  onPress,
  isFavorite,
  onToggleFavorite,
}) {
  // filter results only have name + photo, so details can be empty
  const details = [meal.strArea, meal.strCategory].filter(Boolean).join(" · ");

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* /preview gives a smaller image, which loads faster in the list */}
      <Image
        source={{ uri: `${meal.strMealThumb}/preview` }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {meal.strMeal}
        </Text>
        <Text style={styles.details} numberOfLines={1}>
          {details || "Tap for full recipe"}
        </Text>
      </View>

      {onToggleFavorite && (
        <TouchableOpacity
          onPress={onToggleFavorite}
          hitSlop={10}
          style={styles.heart}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={24}
            color={isFavorite ? COLORS.heart : COLORS.textLight}
          />
        </TouchableOpacity>
      )}
      <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: RADIUS.sm,
  },
  info: {
    flex: 1,
    marginHorizontal: SPACING.md,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
  },
  details: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: 4,
  },
  heart: {
    marginRight: SPACING.sm,
  },
});
