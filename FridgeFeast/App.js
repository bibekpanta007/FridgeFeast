import { Text, View, ActivityIndicator } from 'react-native';
import useApiData from './src/hooks/useApiData';
import { getCategories } from './src/api/mealApi';

// temporary test: check the API and hook work
export default function App() {
  const { data, loading, error } = useApiData(getCategories);

  if (loading) return <ActivityIndicator style={{ marginTop: 100 }} size="large" />;
  if (error) return <Text style={{ marginTop: 100 }}>{error}</Text>;

  return (
    <View style={{ marginTop: 80, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
        Loaded {data.length} categories
      </Text>
      {data.map((c) => (
        <Text key={c.idCategory}>{c.strCategory}</Text>
      ))}
    </View>
  );
}