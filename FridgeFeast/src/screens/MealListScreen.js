import { View, Text, Button, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function MealListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meal List</Text>
      <Button
        title="Open a Meal"
        color={COLORS.primary}
        onPress={() => navigation.navigate('MealDetail')}
      />
      <Button title="Back" color={COLORS.textLight} onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
});