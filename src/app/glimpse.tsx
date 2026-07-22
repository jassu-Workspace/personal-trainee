import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { createClient } from '@supabase/supabase-js';

// ponytail: Using inline supabase client for the glimpse -> Move to your store/lib once validated
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseKey);

export default function FoodGlimpseScreen() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFoods() {
      // Fetching max 20 items to not bloat the UI, just a glimpse!
      const { data, error } = await supabase
        .from('food_items')
        .select('*')
        .limit(20);
      
      if (!error && data) {
        setFoods(data);
      } else if (error) {
        console.error("Supabase Error:", error);
      }
      setLoading(false);
    }
    
    if (supabaseUrl && supabaseKey) {
      fetchFoods();
    } else {
      console.warn("Supabase credentials missing in .env");
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dataset Glimpse</Text>
      
      {foods.length === 0 ? (
        <Text style={styles.emptyText}>
          No data found. Did you run the SQL script and seed script?
        </Text>
      ) : (
        <FlatList
          data={foods}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>
                {item.diet || 'Unknown'} | {item.flavor_profile || 'Unknown'}
              </Text>
              <Text style={styles.cardIngredients}>{item.ingredients}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    padding: 20, 
    backgroundColor: '#fff'
  },
  centered: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center'
  },
  title: {
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 20
  },
  card: {
    marginBottom: 15, 
    padding: 15, 
    backgroundColor: '#f8f9fa', 
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee'
  },
  cardTitle: {
    fontSize: 18, 
    fontWeight: 'bold',
    marginBottom: 4
  },
  cardSubtitle: {
    fontSize: 14, 
    color: '#666',
    marginBottom: 8
  },
  cardIngredients: {
    fontSize: 12, 
    color: '#333'
  }
});
