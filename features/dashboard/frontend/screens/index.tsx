import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, FlatList, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VictoryLine, VictoryChart, VictoryTheme, VictoryAxis, VictoryScatter } from './Chart';
import { useStore } from '@/store';
import { MaterialIcons } from '@expo/vector-icons';

const colors = {
  background: '#f7f9fb',
  onBackground: '#191c1e',
  surface: '#f7f9fb',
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

// Mock ML Model values for the "User DNA"
const USER_DNA = {
  volatilityTolerance: 1.5, // kg
};

export default function DashboardScreen() {
  const { weightLog, addWeightLog } = useStore();
  const screenWidth = Dimensions.get('window').width;
  const [weightInput, setWeightInput] = useState('');
  
  // Gamification States
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'analyzing' | 'verified' | 'anomaly'>('idle');
  const [dnaScore, setDnaScore] = useState(98);

  const handleAddWeight = () => {
    const weight = parseFloat(weightInput);
    if (isNaN(weight)) return;

    setVerificationStatus('analyzing');
    
    // Simulate ML "User DNA" Analysis
    setTimeout(() => {
      let isAnomaly = false;
      
      if (weightLog.length > 0) {
        const lastWeight = weightLog[weightLog.length - 1].weight;
        const diff = Math.abs(weight - lastWeight);
        
        // If the change is outside the DNA Volatility Tolerance, flag it
        if (diff > USER_DNA.volatilityTolerance) {
          isAnomaly = true;
        }
      }

      if (isAnomaly) {
        setVerificationStatus('anomaly');
        setDnaScore(prev => Math.max(prev - 5, 0));
      } else {
        setVerificationStatus('verified');
        setDnaScore(prev => Math.min(prev + 2, 100));
        addWeightLog({ date: new Date().toISOString().split('T')[0], weight });
      }
      
      setWeightInput('');
      
      // Reset status after a few seconds
      setTimeout(() => setVerificationStatus('idle'), 3000);
    }, 1500);
  };

  const chartData = weightLog.map((log, index) => ({
    x: index + 1,
    y: log.weight,
    label: log.date.slice(5) // MM-DD
  }));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>User DNA Profile</Text>
        <View style={styles.dnaBadge}>
          <MaterialIcons name="fingerprint" size={16} color={colors.primary} />
          <Text style={styles.dnaScoreText}>{dnaScore}% Integrity</Text>
        </View>
      </View>

      {/* Gamified ML Verification Feedback */}
      {verificationStatus !== 'idle' && (
        <View style={[
          styles.verificationAlert, 
          verificationStatus === 'analyzing' && styles.alertAnalyzing,
          verificationStatus === 'verified' && styles.alertVerified,
          verificationStatus === 'anomaly' && styles.alertAnomaly,
        ]}>
          <MaterialIcons 
            name={
              verificationStatus === 'analyzing' ? 'memory' : 
              verificationStatus === 'verified' ? 'verified' : 'warning'
            } 
            size={24} 
            color={
              verificationStatus === 'analyzing' ? colors.onSurfaceVariant : 
              verificationStatus === 'verified' ? colors.onPrimaryContainer : colors.onErrorContainer
            } 
          />
          <Text style={[
            styles.alertText,
            verificationStatus === 'verified' && { color: colors.onPrimaryContainer },
            verificationStatus === 'anomaly' && { color: colors.onErrorContainer }
          ]}>
            {verificationStatus === 'analyzing' && 'Analyzing against User DNA...'}
            {verificationStatus === 'verified' && 'Verified! Pattern Matches DNA. +50 XP'}
            {verificationStatus === 'anomaly' && 'ANOMALY DETECTED. Deviation exceeds Volatility Baseline.'}
          </Text>
        </View>
      )}

      {/* ML Data Visualization Chart */}
      <View style={styles.chartContainer}>
        {weightLog.length > 0 ? (
          <VictoryChart theme={VictoryTheme.material} height={220} width={screenWidth - 56}>
            <VictoryAxis dependentAxis style={{ tickLabels: { fill: colors.onSurfaceVariant, fontSize: 10 } }} />
            <VictoryAxis 
              fixLabelOverlap={true}
              tickCount={6}
              tickFormat={(t) => chartData[t - 1]?.label || ''} 
              style={{ tickLabels: { fill: colors.onSurfaceVariant, fontSize: 10 } }} 
            />
            <VictoryLine
              data={chartData}
              style={{
                data: { stroke: colors.primary, strokeWidth: 3 },
              }}
              animate={{ duration: 500 }}
            />
            <VictoryScatter
              data={chartData}
              size={5}
              style={{ data: { fill: colors.primaryContainer } }}
            />
          </VictoryChart>
        ) : (
          <Text style={styles.emptyText}>DNA Baseline Empty. Log data to calibrate.</Text>
        )}
      </View>

      {/* Verification Input */}
      <View style={styles.logSection}>
        <Text style={styles.sectionTitle}>Log Daily Biomarker</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Current Weight (kg)"
            placeholderTextColor={colors.onSurfaceVariant}
            keyboardType="numeric"
            value={weightInput}
            onChangeText={setWeightInput}
            editable={verificationStatus === 'idle'}
          />
          <TouchableOpacity 
            style={[styles.verifyButton, verificationStatus !== 'idle' && { opacity: 0.5 }]} 
            onPress={handleAddWeight}
            disabled={verificationStatus !== 'idle'}
          >
            <MaterialIcons name="policy" size={20} color={colors.onPrimaryContainer} />
            <Text style={styles.verifyButtonText}>Verify Log</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.historyTitle}>Verified History</Text>
      <FlatList
        data={weightLog.slice().reverse()}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.logItem}>
            <View style={styles.logRow}>
              <MaterialIcons name="check-circle" size={16} color={colors.primary} />
              <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <Text style={styles.weightText}>{item.weight} kg</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.onSurface,
    letterSpacing: -0.5,
  },
  dnaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  dnaScoreText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
    marginLeft: 4,
  },
  verificationAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  alertAnalyzing: {
    backgroundColor: colors.surfaceContainerHigh,
  },
  alertVerified: {
    backgroundColor: colors.primaryContainer,
  },
  alertAnomaly: {
    backgroundColor: colors.errorContainer,
  },
  alertText: {
    fontWeight: '600',
    marginLeft: 12,
    fontSize: 14,
    flex: 1,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 8,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  emptyText: {
    padding: 40,
    color: colors.onSurfaceVariant,
    fontStyle: 'italic',
  },
  logSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 52,
    borderColor: colors.surfaceContainerHigh,
    borderWidth: 2,
    marginRight: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.surfaceContainerLowest,
    fontSize: 16,
    fontWeight: '600',
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryContainer,
    height: 52,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  verifyButtonText: {
    color: colors.onPrimaryContainer,
    fontWeight: '700',
    fontSize: 16,
    marginLeft: 8,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: 12,
  },
  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceContainerHigh,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 12,
    marginBottom: 8,
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    color: colors.onSurfaceVariant,
    fontWeight: '500',
    marginLeft: 8,
  },
  weightText: {
    fontWeight: '800',
    color: colors.onSurface,
    fontSize: 16,
  }
});
