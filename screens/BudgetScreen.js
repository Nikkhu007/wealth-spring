import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TextInput, TouchableOpacity, Alert
} from 'react-native';
import { COLORS, SHADOW } from '../utils/theme';
import { saveUserData } from '../utils/storage';

const CATEGORIES = [
  { key: 'rent', label: 'Rent / EMI', emoji: '🏠', defaultPct: 0.35 },
  { key: 'food', label: 'Food & Groceries', emoji: '🍱', defaultPct: 0.20 },
  { key: 'transport', label: 'Transport', emoji: '🚗', defaultPct: 0.10 },
  { key: 'utilities', label: 'Utilities', emoji: '💡', defaultPct: 0.08 },
  { key: 'entertainment', label: 'Entertainment', emoji: '🎬', defaultPct: 0.10 },
  { key: 'health', label: 'Health & Fitness', emoji: '💊', defaultPct: 0.07 },
  { key: 'shopping', label: 'Shopping', emoji: '🛍️', defaultPct: 0.10 },
];

export default function BudgetScreen({ userData, onUpdate }) {
  const initBudget = () => {
    let budget = {};
    CATEGORIES.forEach(c => {
      budget[c.key] = Math.round(userData.expenses * c.defaultPct);
    });
    return budget;
  };

  const [budget, setBudget] = useState(initBudget());
  const [editing, setEditing] = useState(null);

  const totalBudgeted = Object.values(budget).reduce((a, b) => a + (parseFloat(b) || 0), 0);
  const savings = userData.income - totalBudgeted;
  const savingsPct = userData.income > 0 ? (savings / userData.income * 100).toFixed(1) : 0;

  const updateCategory = (key, value) => {
    setBudget(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    const updatedUser = { ...userData, expenses: totalBudgeted };
    await saveUserData(updatedUser);
    onUpdate(updatedUser);
    Alert.alert('Saved! ✅', 'Your budget has been updated.');
  };

  const getBarWidth = (val) => {
    if (!totalBudgeted) return '0%';
    return `${Math.min(100, (val / totalBudgeted) * 100)}%`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Budget Planner</Text>
        <Text style={styles.subtitle}>Tap any category to edit</Text>
      </View>

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Income</Text>
          <Text style={styles.summaryValue}>₹{userData.income.toLocaleString('en-IN')}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Budgeted</Text>
          <Text style={[styles.summaryValue, { color: COLORS.warning }]}>
            ₹{totalBudgeted.toLocaleString('en-IN')}
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Savings</Text>
          <Text style={[styles.summaryValue, { color: savings >= 0 ? COLORS.secondary : COLORS.danger }]}>
            ₹{Math.abs(savings).toLocaleString('en-IN')}
          </Text>
        </View>
      </View>

      {/* Savings Rate */}
      <View style={styles.rateCard}>
        <Text style={styles.rateLabel}>Savings Rate: <Text style={{ color: savings >= 0 ? COLORS.secondary : COLORS.danger }}>{savingsPct}%</Text></Text>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, {
            width: `${Math.min(100, Math.max(0, parseFloat(savingsPct)))}%`,
            backgroundColor: savings >= 0 ? COLORS.secondary : COLORS.danger,
          }]} />
        </View>
        <Text style={styles.rateHint}>
          {parseFloat(savingsPct) >= 30 ? '🎉 Great savings rate!' : parseFloat(savingsPct) >= 20 ? '👍 Good, aim for 30%' : '⚠️ Try to save at least 20%'}
        </Text>
      </View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Expense Categories</Text>

      {CATEGORIES.map((cat) => {
        const val = parseFloat(budget[cat.key]) || 0;
        const isEditing = editing === cat.key;
        return (
          <TouchableOpacity
            key={cat.key}
            style={[styles.catCard, isEditing && styles.catCardActive]}
            onPress={() => setEditing(isEditing ? null : cat.key)}
            activeOpacity={0.8}
          >
            <View style={styles.catHeader}>
              <View style={styles.catLeft}>
                <Text style={styles.catEmoji}>{cat.emoji}</Text>
                <Text style={styles.catLabel}>{cat.label}</Text>
              </View>
              {isEditing ? (
                <TextInput
                  style={styles.catInput}
                  value={String(budget[cat.key])}
                  onChangeText={(v) => updateCategory(cat.key, v)}
                  keyboardType="numeric"
                  autoFocus
                  selectTextOnFocus
                />
              ) : (
                <Text style={styles.catValue}>₹{val.toLocaleString('en-IN')}</Text>
              )}
            </View>
            <View style={styles.catBarBg}>
              <View style={[styles.catBarFill, { width: getBarWidth(val) }]} />
            </View>
            <Text style={styles.catPct}>
              {totalBudgeted > 0 ? ((val / totalBudgeted) * 100).toFixed(1) : 0}% of budget
            </Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.85}>
        <Text style={styles.saveBtnText}>Save Budget ✓</Text>
      </TouchableOpacity>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.primary },
  subtitle: { fontSize: 14, color: COLORS.gray, marginTop: 2 },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    margin: 16,
    padding: 20,
    ...SHADOW.medium,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginBottom: 4 },
  summaryValue: { color: COLORS.white, fontSize: 16, fontWeight: '800' },
  divider: { width: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
  rateCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    ...SHADOW.small,
  },
  rateLabel: { fontSize: 15, fontWeight: '700', color: COLORS.primary, marginBottom: 10 },
  progressBg: { backgroundColor: COLORS.lightGray, borderRadius: 8, height: 8, marginBottom: 8 },
  progressFill: { height: 8, borderRadius: 8, minWidth: 4 },
  rateHint: { fontSize: 13, color: COLORS.gray },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.primary, paddingHorizontal: 20, marginBottom: 8 },
  catCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    ...SHADOW.small,
  },
  catCardActive: { borderColor: COLORS.secondary },
  catHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  catLeft: { flexDirection: 'row', alignItems: 'center' },
  catEmoji: { fontSize: 22, marginRight: 10 },
  catLabel: { fontSize: 15, fontWeight: '600', color: COLORS.primary },
  catValue: { fontSize: 16, fontWeight: '700', color: COLORS.primary },
  catInput: {
    fontSize: 16, fontWeight: '700', color: COLORS.secondary,
    borderBottomWidth: 2, borderBottomColor: COLORS.secondary,
    minWidth: 80, textAlign: 'right', paddingBottom: 2,
  },
  catBarBg: { backgroundColor: COLORS.lightGray, borderRadius: 4, height: 6, marginBottom: 4 },
  catBarFill: { height: 6, borderRadius: 4, backgroundColor: COLORS.secondary + '80' },
  catPct: { fontSize: 11, color: COLORS.gray },
  saveBtn: {
    backgroundColor: COLORS.secondary,
    margin: 16,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOW.medium,
  },
  saveBtnText: { color: COLORS.white, fontSize: 17, fontWeight: '700' },
});
