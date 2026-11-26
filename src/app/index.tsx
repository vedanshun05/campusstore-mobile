import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.brandRow}>
          <View style={styles.brandMark}>
            <Text style={styles.brandInitials}>CS</Text>
          </View>
          <View style={styles.brandCopy}>
            <Text accessibilityRole="header" style={styles.brand}>CampusStore</Text>
            <Text style={styles.location}>North Campus · Student Centre</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroRing} />
          <View style={[styles.heroRing, styles.innerRing]} />
          <Text style={styles.tagline}>Between classes, find what you need.</Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            accessibilityLabel="Search campus essentials"
            autoCapitalize="none"
            placeholder="Search campus essentials"
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            style={styles.search}
          />
        </View>

        <View style={styles.categories}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.intro}>
            Browse lecture supplies, quick snacks, study gear, and refill essentials.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 18,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandMark: {
    backgroundColor: colors.mint,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  brandInitials: {
    color: colors.green,
    fontSize: 16,
    fontWeight: '800',
  },
  brandCopy: {
    flex: 1,
  },
  brand: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  location: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
  hero: {
    backgroundColor: colors.green,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 24,
    overflow: 'hidden',
    minHeight: 136,
    justifyContent: 'center',
  },
  heroRing: {
    position: 'absolute',
    right: -44,
    bottom: -83,
    width: 207,
    height: 207,
    borderWidth: 1,
    borderColor: '#648574',
    borderRadius: 104,
  },
  innerRing: {
    right: -24,
    bottom: -63,
    width: 167,
    height: 167,
    borderRadius: 84,
  },
  tagline: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.9,
    maxWidth: 380,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
  },
  search: {
    flex: 1,
    minHeight: 50,
    color: colors.ink,
    fontSize: 16,
    paddingVertical: 10,
  },
  categories: {
    gap: 6,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  intro: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
  },
});
