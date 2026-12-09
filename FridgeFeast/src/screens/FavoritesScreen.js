import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Header from "../components/Header";
import MealCard from "../components/MealCard";
import { useFavorites } from "../context/FavoritesContext";
import { COLORS, SPACING, RADIUS } from "../constants/theme";

export default function FavoritesScreen({ navigation }) {
  const { favorites, toggleFavorite } = useFavorites();

  const subtitle = favorites.length
    ? `${favorites.length} saved ${favorites.length === 1 ? "meal" : "meals"} this session`
    : "Meals you save will show up here";

  return (
    <View style={styles.container}>
      <Header title="Favorites" subtitle={subtitle} />

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            onPress={() =>
              navigation.navigate("MealDetail", { mealId: item.idMeal })
            }
            isFavorite
            onToggleFavorite={() => toggleFavorite(item)}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyTitle}>No favorites yet</Text>
            <Text style={styles.emptyText}>
              Tap the heart on any recipe to save it here.
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("HomeTab")}
            >
              <Text style={styles.buttonText}>Find recipes</Text>
            </TouchableOpacity>
          </View>
        }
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
  button: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.round,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: "600",
    fontSize: 15,
  },
});
