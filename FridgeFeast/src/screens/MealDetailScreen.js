import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import Header from "../components/Header";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useApiData from "../hooks/useApiData";
import { useFavorites } from "../context/FavoritesContext";
import { getMealById } from "../api/mealApi";
import { getIngredients, getSteps } from "../utils/recipeHelpers";
import { COLORS, SPACING, RADIUS } from "../constants/theme";

export default function MealDetailScreen({ route, navigation }) {
  const { mealId } = route.params;
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useFavorites();
  const {
    data: meal,
    loading,
    error,
    refetch,
  } = useApiData(getMealById, mealId);

  // loading and error states still get a header so the user can go back
  if (loading || error || !meal) {
    return (
      <View style={styles.container}>
        <Header title="Recipe" onBack={navigation.goBack} />
        {loading ? (
          <LoadingSpinner message="Loading recipe..." />
        ) : (
          <ErrorMessage
            message={error || "Recipe not found."}
            onRetry={refetch}
          />
        )}
      </View>
    );
  }

  const ingredients = getIngredients(meal);
  const steps = getSteps(meal.strInstructions);
  const saved = isFavorite(meal.idMeal);

  // category, cuisine and up to two extra tags, without duplicates
  const extraTags = meal.strTags
    ? meal.strTags.split(",").map((t) => t.trim())
    : [];
  const tags = [
    ...new Set([meal.strCategory, meal.strArea, ...extraTags.slice(0, 2)]),
  ].filter(Boolean);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Image source={{ uri: meal.strMealThumb }} style={styles.image} />

        <View style={styles.content}>
          <Text style={styles.title}>{meal.strMeal}</Text>

          <View style={styles.tagRow}>
            {tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>
            Ingredients ({ingredients.length})
          </Text>
          <View style={styles.box}>
            {ingredients.map((item, index) => (
              <View
                key={`${item.name}-${index}`}
                style={[
                  styles.ingredientRow,
                  index < ingredients.length - 1 && styles.divider,
                ]}
              >
                <Text style={styles.ingredientName}>{item.name}</Text>
                <Text style={styles.ingredientMeasure}>{item.measure}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Instructions</Text>
          {steps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}

          {meal.strYoutube ? (
            <TouchableOpacity
              style={styles.videoButton}
              onPress={() => Linking.openURL(meal.strYoutube)}
            >
              <Ionicons name="logo-youtube" size={22} color={COLORS.white} />
              <Text style={styles.videoText}>Watch video</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </ScrollView>

      {/* back and heart buttons float over the photo and stay in place while scrolling */}
      <TouchableOpacity
        style={[
          styles.circleButton,
          { top: insets.top + SPACING.sm, left: SPACING.md },
        ]}
        onPress={navigation.goBack}
      >
        <Ionicons name="chevron-back" size={24} color={COLORS.text} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.circleButton,
          { top: insets.top + SPACING.sm, right: SPACING.md },
        ]}
        onPress={() => toggleFavorite(meal)}
      >
        <Ionicons
          name={saved ? "heart" : "heart-outline"}
          size={22}
          color={saved ? COLORS.heart : COLORS.text}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    paddingBottom: SPACING.xl,
  },
  image: {
    width: "100%",
    height: 300,
  },
  content: {
    marginTop: -RADIUS.lg, // pulls the card up over the photo a little
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    padding: SPACING.md,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: COLORS.text,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  tag: {
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: RADIUS.round,
  },
  tagText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  box: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  ingredientName: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
  },
  ingredientMeasure: {
    marginLeft: SPACING.md,
    fontSize: 15,
    color: COLORS.textLight,
  },
  stepRow: {
    flexDirection: "row",
    marginBottom: SPACING.md,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.sm,
    marginTop: 1,
  },
  stepNumberText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 13,
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
  },
  videoButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF0000",
    paddingVertical: 14,
    borderRadius: RADIUS.round,
    marginTop: SPACING.md,
  },
  videoText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: SPACING.sm,
  },
  circleButton: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});
