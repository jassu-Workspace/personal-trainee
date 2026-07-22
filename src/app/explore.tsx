import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import foodData from '../data/food.json';

interface FoodItem {
  id: number;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
}

export default function FoodSearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<FoodItem[]>([]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setResults(foodData);
    } else {
      const lowerQuery = searchQuery.toLowerCase();
      setResults(
        foodData.filter((item: FoodItem) => 
          item.name.toLowerCase().includes(lowerQuery)
        )
      );
    }
  }, [searchQuery]);

  const handleAddFood = (item: FoodItem) => {
    // In a real app, this would add to a meal log via Zustand
    alert(`Logged ${item.name} (${item.calories} kcal)`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Food Logging</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search for food..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.foodItem}>
            <View style={styles.foodInfo}>
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.foodMacros}>
                {item.calories} kcal • {item.protein}g P • {item.carbs}g C • {item.fat}g F
              </Text>
              <Text style={styles.foodServing}>{item.servingSize}</Text>
            </View>
            <TouchableOpacity style={styles.addButton} onPress={() => handleAddFood(item)}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No matching food found.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FCFF',
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#333'
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  foodMacros: {
    color: '#666',
    fontSize: 14,
    marginTop: 4,
  },
  foodServing: {
    color: '#999',
    fontSize: 12,
    marginTop: 2,
  },
  addButton: {
    backgroundColor: '#0d74ce',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  }
});
