import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL || '',
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''
);

export default function DatasetExplorerScreen() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('exercise'); // toggle between exercise and food

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const { data: results, error } = await supabase
        .from('raw_datasets')
        .select('*')
        .eq('category', category)
        .limit(20); 
      
      if (!error && results) {
        setData(results);
      }
      setLoading(false);
    }
    fetchData();
  }, [category]);

  const renderPayload = (payload) => {
    // Dynamically render whatever JSON is inside the payload
    return Object.entries(payload).map(([key, value]) => {
      // Skip massive text blocks or nested objects for the glimpse
      if (typeof value === 'object' || String(value).length > 50) return null;
      return (
        <Text key={key} style={styles.jsonText}>
          <Text style={{fontWeight: 'bold'}}>{key}: </Text>
          {String(value)}
        </Text>
      );
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Universal Dataset Explorer</Text>
      
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, category === 'exercise' && styles.activeTab]}
          onPress={() => setCategory('exercise')}
        >
          <Text style={[styles.tabText, category === 'exercise' && styles.activeTabText]}>Exercises</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, category === 'food' && styles.activeTab]}
          onPress={() => setCategory('food')}
        >
          <Text style={[styles.tabText, category === 'food' && styles.activeTabText]}>Foods</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.centered}><ActivityIndicator size="large" /></View>
      ) : data.length === 0 ? (
        <Text style={styles.emptyText}>No data. Run the universal seed script.</Text>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardSource}>Source: {item.source_file}</Text>
              {renderPayload(item.payload)}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  tabContainer: { flexDirection: 'row', marginBottom: 15 },
  tab: { flex: 1, padding: 10, alignItems: 'center', backgroundColor: '#e0e0e0', borderRadius: 5, marginHorizontal: 5 },
  activeTab: { backgroundColor: '#007AFF' },
  tabText: { fontSize: 16, color: '#333' },
  activeTabText: { color: '#fff', fontWeight: 'bold' },
  card: { marginBottom: 15, padding: 15, backgroundColor: '#fff', borderRadius: 8, elevation: 2 },
  cardSource: { fontSize: 12, color: '#888', marginBottom: 10, textTransform: 'uppercase' },
  jsonText: { fontSize: 14, color: '#444', marginBottom: 4 },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#666' }
});
