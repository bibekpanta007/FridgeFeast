import { View, Text, FlatList, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Header from "../components/Header";
import MealCard from "../components/MealCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useApiData from "../hooks/useApiData";
import { useFavorites } from "../context/FavoritesContext";
import {
  searchByIngredient,
  searchByName,
  getMealsByCategory,
} from "../api/mealApi";
import { COLORS, SPACING } from "../constants/theme";

export default function MealListScreen({ route, navigation }) {
  const { query, mode, category } = route.params || {};
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  // pick the right API call depending on how the user got here
  let apiFunction = searchByName;
  if (category) apiFunction = getMealsByCategory;
  else if (mode === "ingredient") apiFunction = searchByIngredient;

  const { data, loading, error, refetch } = useApiData(
    apiFunction,
    category || query,
  );

  const title = category || `"${query}"`;
  const searchType = category
    ? "Category"
    : mode === "ingredient"
      ? "Ingredient search"
      : "Meal name search";
  const subtitle = data
    ? `${searchType} · ${data.length} ${data.length === 1 ? "recipe" : "recipes"}`
    : searchType;

  const renderContent = () => {
    // first load: full-screen spinner or error
    if (loading && !data)
      return <LoadingSpinner message="Finding recipes..." />;
    if (error && !data)
      return <ErrorMessage message={error} onRetry={refetch} />;

    return (
      <FlatList
        data={data}
        keyExtractor={(item) => item.idMeal}
        extraData={favorites} // re-render the hearts when favorites change
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            onPress={() =>
              navigation.navigate("MealDetail", { mealId: item.idMeal })
            }
            isFavorite={isFavorite(item.idMeal)}
            onToggleFavorite={() => toggleFavorite(item)}
          />
        )}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={refetch}
        initialNumToRender={8}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="restaurant-outline"
              size={56}
              color={COLORS.textLight}
            />
            <Text style={styles.emptyTitle}>No meals found</Text>
            <Text style={styles.emptyText}>
              {mode === "ingredient"
                ? 'Try a simpler ingredient like "chicken", "rice" or "eggs".'
                : "Try a different name, or search by ingredient instead."}
            </Text>
          </View>
        }
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header title={title} subtitle={subtitle} onBack={navigation.goBack} />
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.md,
    flexGrow: 1,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.lg,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.md,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: SPACING.sm,
  },
});
