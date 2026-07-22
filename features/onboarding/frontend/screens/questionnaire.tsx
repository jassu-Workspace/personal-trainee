import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function QuestionnaireScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Data state
  const [goal, setGoal] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [experience, setExperience] = useState('');

  // Final step state
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    if (step === 4) {
      setIsGenerating(true);
      const timer = setTimeout(() => {
        setIsGenerating(false);
      }, 3000); // 3 seconds simulation
      return () => clearTimeout(timer);
    }
  }, [step]);

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const isStep1Valid = goal !== '';
  const isStep2Valid = age !== '' && height !== '' && weight !== '';
  const isStep3Valid = experience !== '';

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>What is your primary goal?</Text>
      <Text style={styles.subtitle}>This helps us tailor your plan to your specific needs.</Text>
      
      <View style={styles.optionsContainer}>
        {['Lose Fat', 'Build Muscle', 'Recomp'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.card,
              goal === item && styles.cardActive,
            ]}
            onPress={() => setGoal(item)}
            activeOpacity={0.7}
          >
            <Text style={[styles.cardText, goal === item && styles.cardTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={[styles.button, !isStep1Valid && styles.buttonDisabled]} 
        onPress={nextStep}
        disabled={!isStep1Valid}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>Let's get your stats</Text>
      <Text style={styles.subtitle}>We use this to calculate your macros and set an accurate baseline.</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Age</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 25"
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
          placeholderTextColor="#999"
        />
        
        <Text style={styles.inputLabel}>Height (cm/in)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 180"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
          placeholderTextColor="#999"
        />
        
        <Text style={styles.inputLabel}>Current Weight (kg/lb)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 75"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backButton} onPress={prevStep}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, styles.flex1, !isStep2Valid && styles.buttonDisabled]} 
          onPress={nextStep}
          disabled={!isStep2Valid}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>What's your experience level?</Text>
      <Text style={styles.subtitle}>We'll match the workout difficulty and programming to you.</Text>
      
      <View style={styles.optionsContainer}>
        {['Beginner', 'Intermediate', 'Advanced'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.card,
              experience === item && styles.cardActive,
            ]}
            onPress={() => setExperience(item)}
            activeOpacity={0.7}
          >
            <Text style={[styles.cardText, experience === item && styles.cardTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backButton} onPress={prevStep}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, styles.flex1, !isStep3Valid && styles.buttonDisabled]} 
          onPress={nextStep}
          disabled={!isStep3Valid}
        >
          <Text style={styles.buttonText}>Finish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.finalContainer}>
      {isGenerating ? (
        <>
          <ActivityIndicator size="large" color="#006c49" />
          <Text style={styles.generatingText}>Generating Initial DNA Baseline...</Text>
          <Text style={styles.generatingSubText}>Analyzing your stats and configuring your unique profile</Text>
        </>
      ) : (
        <>
          <View style={styles.successCircle}>
            <Text style={styles.successIcon}>✓</Text>
          </View>
          <Text style={styles.title}>You're all set!</Text>
          <Text style={styles.subtitle}>Your personalized plan is ready.</Text>
          <TouchableOpacity 
            style={[styles.button, { width: '100%' }]} 
            onPress={() => router.replace('/')} // Can be changed to actual dashboard route
          >
            <Text style={styles.buttonText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {step < 4 && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(step / 3) * 100}%` }]} />
            </View>
            <Text style={styles.progressText}>Step {step} of 3</Text>
          </View>
        )}
        
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fb',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  progressContainer: {
    marginBottom: 40,
    marginTop: 40,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e1e8ed',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#006c49',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  stepContainer: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32,
    lineHeight: 22,
  },
  optionsContainer: {
    gap: 16,
    marginBottom: 40,
  },
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  cardActive: {
    borderColor: '#006c49',
    backgroundColor: '#e8f3ef',
  },
  cardText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  cardTextActive: {
    color: '#006c49',
  },
  inputContainer: {
    gap: 16,
    marginBottom: 40,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: -8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e8ed',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  flex1: {
    flex: 1,
  },
  button: {
    backgroundColor: '#006c49',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#006c49',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonDisabled: {
    backgroundColor: '#a3c2b5',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  backButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e8ed',
  },
  backButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '700',
  },
  finalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400,
  },
  generatingText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a1a',
    marginTop: 24,
    textAlign: 'center',
  },
  generatingSubText: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  successCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#006c49',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#006c49',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  successIcon: {
    color: '#ffffff',
    fontSize: 44,
    fontWeight: 'bold',
  },
});
