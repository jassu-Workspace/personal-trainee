import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  ScrollView, 
  Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

const colors = {
  background: '#f7f9fb',
  onBackground: '#191c1e',
  surface: '#ffffff',
  onSurface: '#191c1e',
  onSurfaceVariant: '#3c4a42',
  outlineVariant: '#bbcabf',
  primary: '#006c49',
  primaryFixed: '#6ffbbe',
  surfaceContainerHigh: '#e6e8ea',
  primaryContainer: '#10b981',
  onPrimaryContainer: '#00422b',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f2f4f6',
  surfaceContainer: '#eceef0',
  error: '#ba1a1a',
  errorContainer: '#ffdad6',
  onErrorContainer: '#93000a',
};

// Hardcoded JSON array of common foods
const COMMON_FOODS = [
  { id: '1', name: 'Chicken Breast (100g)', protein: 31, carbs: 0, fat: 3.6, calories: 165 },
  { id: '2', name: 'Roti (1 piece)', protein: 3, carbs: 17, fat: 0.4, calories: 85 },
  { id: '3', name: 'Dal (100g)', protein: 9, carbs: 20, fat: 0.4, calories: 116 },
  { id: '4', name: 'Paneer (100g)', protein: 18, carbs: 1.2, fat: 20, calories: 265 },
  { id: '5', name: 'White Rice (100g)', protein: 2.7, carbs: 28, fat: 0.3, calories: 130 },
  { id: '6', name: 'Egg (1 large)', protein: 6.3, carbs: 0.4, fat: 4.8, calories: 72 },
  { id: '7', name: 'Oats (50g)', protein: 8.5, carbs: 34, fat: 3.5, calories: 195 },
  { id: '8', name: 'Almonds (30g)', protein: 6, carbs: 6, fat: 15, calories: 173 },
];

const DAILY_GOALS = {
  protein: 120,
  carbs: 250,
  fat: 60,
  calories: 2000,
};

type FoodItem = typeof COMMON_FOODS[0];
type BasketItem = FoodItem & { cartId: string };

const ProgressBar = ({ label, consumed, goal, color }: { label: string, consumed: number, goal: number, color: string }) => {
  const progress = Math.min(consumed / goal, 1);
  return (
    <View style={styles.macroCard}>
      <View style={styles.macroHeader}>
        <Text style={styles.macroLabel}>{label}</Text>
        <Text style={styles.macroValue}>{consumed.toFixed(0)} / {goal}g</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
};

export default function NutritionScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [basket, setBasket] = useState<BasketItem[]>([]);

  const totalMacros = basket.reduce((acc, food) => {
    acc.protein += food.protein;
    acc.carbs += food.carbs;
    acc.fat += food.fat;
    acc.calories += food.calories;
    return acc;
  }, { protein: 0, carbs: 0, fat: 0, calories: 0 });

  const filteredFoods = COMMON_FOODS.filter(food => 
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToBasket = (food: FoodItem) => {
    setBasket(prev => [...prev, { ...food, cartId: Math.random().toString() }]);
  };

  const removeFromBasket = (cartId: string) => {
    setBasket(prev => prev.filter(item => item.cartId !== cartId));
  };

  const submitToModel = () => {
    if (basket.length === 0) {
      Alert.alert('Empty Basket', 'Please add some foods before submitting.');
      return;
    }
    Alert.alert('Submitted', 'Your nutrition data has been successfully sent to the ML Model for analysis!');
    setBasket([]);
  };

  const renderFoodItem = ({ item }: { item: FoodItem }) => (
    <View style={styles.foodItem}>
      <View style={styles.foodInfo}>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodMacros}>
          {item.calories} kcal • P:{item.protein}g C:{item.carbs}g F:{item.fat}g
        </Text>
      </View>
      <TouchableOpacity 
        style={styles.addButton} 
        onPress={() => addToBasket(item)}
      >
        <MaterialIcons name="add" size={24} color={colors.surface} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Nutrition Dashboard</Text>
        </View>

        {/* Top Section: Progress & Calories */}
        <View style={styles.statsContainer}>
          <View style={styles.caloriesCard}>
            <Text style={styles.caloriesTitle}>Calories Consumed</Text>
            <View style={styles.caloriesRow}>
              <Text style={styles.caloriesValue}>{totalMacros.calories.toFixed(0)}</Text>
              <Text style={styles.caloriesGoal}> / {DAILY_GOALS.calories} kcal</Text>
            </View>
          </View>

          <View style={styles.macrosContainer}>
            <ProgressBar label="Protein" consumed={totalMacros.protein} goal={DAILY_GOALS.protein} color={colors.primary} />
            <ProgressBar label="Carbs" consumed={totalMacros.carbs} goal={DAILY_GOALS.carbs} color="#10b981" />
            <ProgressBar label="Fat" consumed={totalMacros.fat} goal={DAILY_GOALS.fat} color="#f59e0b" />
          </View>
        </View>

        {/* Middle Section: Search & Add Foods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Log Food</Text>
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={24} color={colors.onSurfaceVariant} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search foods (e.g. Chicken, Roti)..."
              placeholderTextColor={colors.onSurfaceVariant}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <View style={styles.searchResults}>
            {filteredFoods.slice(0, 4).map(item => (
              <React.Fragment key={item.id}>
                {renderFoodItem({ item })}
              </React.Fragment>
            ))}
            {filteredFoods.length === 0 && (
              <Text style={styles.noResultsText}>No foods found.</Text>
            )}
          </View>
        </View>

        {/* Bottom Section: Today's Basket */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Basket</Text>
          <View style={styles.basketContainer}>
            {basket.length === 0 ? (
              <View style={styles.emptyBasket}>
                <MaterialIcons name="restaurant-menu" size={48} color={colors.surfaceContainerHigh} />
                <Text style={styles.emptyBasketText}>Your basket is empty. Add some foods above!</Text>
              </View>
            ) : (
              basket.map(item => (
                <View key={item.cartId} style={styles.basketItem}>
                  <View style={styles.basketItemInfo}>
                    <Text style={styles.basketItemName}>{item.name}</Text>
                    <Text style={styles.basketItemMacros}>
                      {item.calories} kcal
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.removeButton}
                    onPress={() => removeFromBasket(item.cartId)}
                  >
                    <MaterialIcons name="close" size={20} color={colors.error} />
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>

          <TouchableOpacity 
            style={[styles.submitBtn, basket.length === 0 && styles.submitBtnDisabled]} 
            onPress={submitToModel}
            activeOpacity={0.8}
          >
            <MaterialIcons name="auto-awesome" size={20} color={colors.surface} style={{ marginRight: 8 }} />
            <Text style={styles.submitBtnText}>Submit to ML Model</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  headerRow: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.onBackground,
    letterSpacing: -0.5,
  },
  statsContainer: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  caloriesCard: {
    alignItems: 'center',
    marginBottom: 24,
  },
  caloriesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  caloriesRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  caloriesValue: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.primary,
  },
  caloriesGoal: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.outlineVariant,
    marginLeft: 4,
  },
  macrosContainer: {
    gap: 16,
  },
  macroCard: {
    width: '100%',
  },
  macroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  macroLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.onSurface,
  },
  macroValue: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.onSurfaceVariant,
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.onBackground,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.onSurface,
    height: '100%',
  },
  searchResults: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  foodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceContainerLow,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: 4,
  },
  foodMacros: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },
  addButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultsText: {
    padding: 16,
    textAlign: 'center',
    color: colors.onSurfaceVariant,
    fontSize: 15,
  },
  basketContainer: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 24,
    padding: 16,
    marginBottom: 24,
    minHeight: 120,
  },
  emptyBasket: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyBasketText: {
    marginTop: 12,
    fontSize: 15,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  basketItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  basketItemInfo: {
    flex: 1,
  },
  basketItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: 2,
  },
  basketItemMacros: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  removeButton: {
    padding: 8,
    backgroundColor: colors.errorContainer,
    borderRadius: 12,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnDisabled: {
    backgroundColor: colors.outlineVariant,
    shadowOpacity: 0,
    elevation: 0,
  },
  submitBtnText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '700',
  },
});
