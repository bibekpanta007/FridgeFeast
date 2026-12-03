import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Keyboard,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useApiData from "../hooks/useApiData";
import { getCategories, getRandomMeal } from "../api/mealApi";
import { COLORS, SPACING, RADIUS } from "../constants/theme";

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("ingredient");

  const categories = useApiData(getCategories);
  const random = useApiData(getRandomMeal);

  const handleSearch = () => {
    if (!query.trim()) return; // don't search for an empty box
    Keyboard.dismiss();
    navigation.navigate("MealList", { query: query.trim(), mode });
  };

  // Everything above the category grid.
  // Kept as a JSX element (not a function) so the keyboard doesn't close while typing
  const listHeader = (
    <View>
      <SearchBar
        value={query}
        onChangeText={setQuery}
        onSubmit={handleSearch}
        mode={mode}
        onModeChange={setMode}
      />

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Random pick of the day</Text>
        <TouchableOpacity onPress={random.refetch} hitSlop={10}>
          <Ionicons name="shuffle" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {random.data ? (
        <TouchableOpacity
          style={styles.randomCard}
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate("MealDetail", { mealId: random.data.idMeal })
          }
        >
          <Image
            source={{ uri: random.data.strMealThumb }}
            style={styles.randomImage}
          />
          {/* dark strip on top of the image so the white text is readable */}
          <View style={styles.randomInfo}>
            <Text style={styles.randomName} numberOfLines={1}>
              {random.data.strMeal}
            </Text>
            <Text style={styles.randomMeta}>
              {[random.data.strArea, random.data.strCategory]
                .filter(Boolean)
                .join(" · ")}
            </Text>
          </View>
        </TouchableOpacity>
      ) : (
        <View style={[styles.randomCard, styles.randomPlaceholder]} />
      )}

      <Text style={[styles.sectionTitle, styles.categoriesTitle]}>
        Browse categories
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="FridgeFeast"
        subtitle="Turn what's in your fridge into a feast"
      />

      <FlatList
        data={categories.data || []}
        keyExtractor={(item) => item.idCategory}
        numColumns={2}
        renderItem={({ item }) => (
          <CategoryCard
            name={item.strCategory}
            image={item.strCategoryThumb}
            onPress={() =>
              navigation.navigate("MealList", { category: item.strCategory })
            }
          />
        )}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          categories.loading ? (
            <LoadingSpinner message="Loading categories..." />
          ) : categories.error ? (
            <ErrorMessage
              message={categories.error}
              onRetry={categories.refetch}
            />
          ) : null
        }
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    paddingHorizontal: SPACING.md - SPACING.xs,
    paddingBottom: SPACING.lg,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
  },
  categoriesTitle: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  randomCard: {
    height: 180,
    borderRadius: RADIUS.lg,
    overflow: "hidden",
  },
  randomPlaceholder: {
    backgroundColor: COLORS.border,
  },
  randomImage: {
    width: "100%",
    height: "100%",
  },
  randomInfo: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: SPACING.md,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  randomName: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  randomMeta: {
    color: COLORS.white,
    fontSize: 13,
    marginTop: 2,
  },
});
