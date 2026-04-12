import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView,
  Platform, Alert
} from 'react-native';
import { COLORS, SIZES, SHADOW } from '../utils/theme';
import { saveUserData } from '../utils/storage';

const RISK_OPTIONS = ['Low', 'Medium', 'High'];

export default function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    age: '',
    income: '',
    expenses: '',
    risk: 'Medium',
  });

  const steps = [
    {
      title: "Welcome to\nWealth Spring 🌱",
      subtitle: "Your personal finance companion",
      field: 'name',
      label: "What's your name?",
      placeholder: 'Enter your full name',
      keyboardType: 'default',
    },
    {
      title: "Nice to meet\nyou! 👋",
      subtitle: `Hello, ${form.name}`,
      field: 'age',
      label: 'How old are you?',
      placeholder: 'Enter your age',
      keyboardType: 'numeric',
    },
    {
      title: "Let's talk\nmoney 💰",
      subtitle: 'Your income details',
      field: 'income',
      label: 'Monthly Income (₹)',
      placeholder: 'e.g. 50000',
      keyboardType: 'numeric',
    },
    {
      title: "Your spending\nhabits 📊",
      subtitle: 'Track where money goes',
      field: 'expenses',
      label: 'Monthly Expenses (₹)',
      placeholder: 'e.g. 30000',
      keyboardType: 'numeric',
    },
  ];

  const handleNext = () => {
    const currentStep = steps[step];
    if (!form[currentStep.field]?.trim()) {
      Alert.alert('Required', 'Please fill in this field to continue.');
      return;
    }
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setStep(steps.length); // move to risk step
    }
  };

  const handleFinish = async () => {
    const userData = {
      ...form,
      income: parseFloat(form.income) || 0,
      expenses: parseFloat(form.expenses) || 0,
      age: parseInt(form.age) || 0,
      goal: parseFloat(form.income) * 6, // 6 months emergency fund
      savedAmount: (parseFloat(form.income) - parseFloat(form.expenses)) * 3,
      createdAt: new Date().toISOString(),
    };
    await saveUserData(userData);
    onComplete(userData);
  };

  const isRiskStep = step === steps.length;
  const current = !isRiskStep ? steps[step] : null;
  const progress = (step / steps.length) * 100;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>

        <View style={styles.content}>
          {!isRiskStep ? (
            <>
              <Text style={styles.title}>{current.title}</Text>
              <Text style={styles.subtitle}>{current.subtitle}</Text>

              <View style={styles.card}>
                <Text style={styles.label}>{current.label}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={current.placeholder}
                  placeholderTextColor={COLORS.gray}
                  keyboardType={current.keyboardType}
                  value={form[current.field]}
                  onChangeText={(val) => setForm({ ...form, [current.field]: val })}
                  autoFocus
                />
              </View>

              <TouchableOpacity style={styles.btn} onPress={handleNext} activeOpacity={0.85}>
                <Text style={styles.btnText}>Continue →</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.title}>{"Your risk\nprofile ⚡"}</Text>
              <Text style={styles.subtitle}>How comfortable are you with investment risk?</Text>

              <View style={styles.riskContainer}>
                {RISK_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.riskCard, form.risk === opt && styles.riskCardActive]}
                    onPress={() => setForm({ ...form, risk: opt })}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.riskEmoji}>
                      {opt === 'Low' ? '🛡️' : opt === 'Medium' ? '⚖️' : '🚀'}
                    </Text>
                    <Text style={[styles.riskLabel, form.risk === opt && styles.riskLabelActive]}>
                      {opt}
                    </Text>
                    <Text style={styles.riskDesc}>
                      {opt === 'Low' ? 'Safe & Steady' : opt === 'Medium' ? 'Balanced Growth' : 'High Returns'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.btn} onPress={handleFinish} activeOpacity={0.85}>
                <Text style={styles.btnText}>Start My Journey 🌱</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, paddingBottom: 40 },
  progressContainer: {
    height: 4,
    backgroundColor: COLORS.border,
    marginHorizontal: 0,
  },
  progressBar: {
    height: 4,
    backgroundColor: COLORS.secondary,
    borderRadius: 2,
  },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 48 },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.primary,
    lineHeight: 44,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 40,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    ...SHADOW.small,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  input: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.primary,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.secondary,
    paddingBottom: 8,
  },
  btn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
    ...SHADOW.medium,
  },
  btnText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },
  riskContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  riskCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    ...SHADOW.small,
  },
  riskCardActive: {
    borderColor: COLORS.secondary,
    backgroundColor: '#F0FDF9',
  },
  riskEmoji: { fontSize: 28, marginBottom: 8 },
  riskLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  riskLabelActive: { color: COLORS.secondary },
  riskDesc: {
    fontSize: 11,
    color: COLORS.gray,
    textAlign: 'center',
  },
});
