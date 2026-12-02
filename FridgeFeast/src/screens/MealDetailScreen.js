import { View, Text, Button, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function MealDetailScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meal Detail</Text>
      <Button title="Back" color={COLORS.primary} onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
});