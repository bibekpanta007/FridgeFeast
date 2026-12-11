import { View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
 
import Header from '../components/Header';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
 
const STEPS = [
  { icon: 'search', text: 'Type an ingredient you have, or search by meal name.' },
  { icon: 'grid-outline', text: 'Or browse a category like Chicken, Pasta or Dessert.' },
  { icon: 'restaurant-outline', text: 'Open a recipe to see ingredients, steps and a video.' },
  { icon: 'heart-outline', text: 'Tap the heart to save meals to your Favorites.' },
];
 
const TEAM = ['Bibek Panta', 'Nyein Chan Tun'];
 
export default function AboutScreen() {
  return (
<View style={styles.container}>
<Header title="About" />
 
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* app logo and name */}
<View style={styles.logoBox}>
<View style={styles.logoCircle}>
<Ionicons name="restaurant" size={40} color={COLORS.white} />
</View>
<Text style={styles.appName}>FridgeFeast</Text>
<Text style={styles.tagline}>Turn what's in your fridge into a feast</Text>
<Text style={styles.version}>Version 1.0</Text>
</View>
 
        <Text style={styles.sectionTitle}>How to use</Text>
<View style={styles.card}>
          {STEPS.map((step, index) => (
<View key={step.icon} style={[styles.stepRow, index < STEPS.length - 1 && styles.divider]}>
<Ionicons name={step.icon} size={22} color={COLORS.primary} />
<Text style={styles.stepText}>{step.text}</Text>
</View>
          ))}
</View>
 
        <Text style={styles.sectionTitle}>Recipe data</Text>
<TouchableOpacity
          style={[styles.card, styles.linkRow]}
          onPress={() => Linking.openURL('https://www.themealdb.com')}
>
<Ionicons name="globe-outline" size={22} color={COLORS.primary} />
<Text style={styles.linkText}>Powered by TheMealDB free API</Text>
<Ionicons name="open-outline" size={18} color={COLORS.textLight} />
</TouchableOpacity>
 
        <Text style={styles.sectionTitle}>Team Byte Kitchen</Text>
<View style={styles.card}>
          {TEAM.map((name, index) => (
<View key={name} style={[styles.stepRow, index < TEAM.length - 1 && styles.divider]}>
<Ionicons name="person-circle-outline" size={24} color={COLORS.primary} />
<Text style={styles.stepText}>{name}</Text>
</View>
          ))}
</View>
 
        <Text style={styles.footer}>
          SODV2205 – Mobile Application Development with React Native I
</Text>
</ScrollView>
</View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  logoBox: {
    alignItems: 'center',
    marginVertical: SPACING.md,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.sm,
  },
  tagline: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
  },
  version: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  stepText: {
    flex: 1,
    marginLeft: SPACING.md,
    fontSize: 15,
    color: COLORS.text,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  linkText: {
    flex: 1,
    marginLeft: SPACING.md,
    fontSize: 15,
    color: COLORS.text,
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: SPACING.xl,
  },
});