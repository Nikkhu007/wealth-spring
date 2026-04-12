import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, TextInput, Alert, Switch
} from 'react-native';
import { COLORS, SHADOW } from '../utils/theme';
import { saveUserData, clearUserData } from '../utils/storage';

const RISK_OPTIONS = ['Low', 'Medium', 'High'];

export default function ProfileScreen({ userData, onUpdate, onReset }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...userData });
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const savings = userData.income - userData.expenses;
  const savingsRate = userData.income > 0 ? (savings / userData.income * 100).toFixed(1) : 0;

  const handleSave = async () => {
    const updated = {
      ...form,
      income: parseFloat(form.income) || 0,
      expenses: parseFloat(form.expenses) || 0,
      age: parseInt(form.age) || 0,
    };
    await saveUserData(updated);
    onUpdate(updated);
    setEditing(false);
    Alert.alert('✅ Saved', 'Your profile has been updated.');
  };

  const handleReset = () => {
    Alert.alert(
      'Reset App',
      'This will clear all your data and restart onboarding. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await clearUserData();
            onReset();
          },
        },
      ]
    );
  };

  const getScoreColor = (rate) => {
    if (rate >= 30) return COLORS.secondary;
    if (rate >= 20) return COLORS.warning;
    return COLORS.danger;
  };

  const financialScore = Math.min(100, Math.max(0, parseFloat(savingsRate) * 2 + 20));

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarText}>{userData.name[0]?.toUpperCase()}</Text>
        </View>
        <Text style={styles.profileName}>{userData.name}</Text>
        <Text style={styles.profileAge}>Age {userData.age} · {userData.risk} Risk</Text>
        <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(parseFloat(savingsRate)) + '20' }]}>
          <Text style={[styles.scoreText, { color: getScoreColor(parseFloat(savingsRate)) }]}>
            💯 Financial Score: {financialScore.toFixed(0)}/100
          </Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { label: 'Income', value: `₹${(userData.income / 1000).toFixed(0)}K`, emoji: '💰' },
          { label: 'Expenses', value: `₹${(userData.expenses / 1000).toFixed(0)}K`, emoji: '📉' },
          { label: 'Savings %', value: `${savingsRate}%`, emoji: '📈' },
        ].map((s, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statEmoji}>{s.emoji}</Text>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Edit Profile */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Profile Details</Text>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => editing ? handleSave() : setEditing(true)}
          >
            <Text style={styles.editBtnText}>{editing ? 'Save ✓' : 'Edit ✏️'}</Text>
          </TouchableOpacity>
        </View>

        {[
          { key: 'name', label: 'Full Name', keyboard: 'default' },
          { key: 'age', label: 'Age', keyboard: 'numeric' },
          { key: 'income', label: 'Monthly Income (₹)', keyboard: 'numeric' },
          { key: 'expenses', label: 'Monthly Expenses (₹)', keyboard: 'numeric' },
        ].map(field => (
          <View key={field.key} style={styles.fieldRow}>
            <Text style={styles.fieldLabel}>{field.label}</Text>
            {editing ? (
              <TextInput
                style={styles.fieldInput}
                value={String(form[field.key])}
                onChangeText={(v) => setForm({ ...form, [field.key]: v })}
                keyboardType={field.keyboard}
              />
            ) : (
              <Text style={styles.fieldValue}>{userData[field.key]}</Text>
            )}
          </View>
        ))}

        {/* Risk Profile */}
        <View style={styles.fieldRow}>
          <Text style={styles.fieldLabel}>Risk Profile</Text>
          {editing ? (
            <View style={styles.riskRow}>
              {RISK_OPTIONS.map(opt => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.riskChip, form.risk === opt && styles.riskChipActive]}
                  onPress={() => setForm({ ...form, risk: opt })}
                >
                  <Text style={[styles.riskChipText, form.risk === opt && styles.riskChipTextActive]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <Text style={styles.fieldValue}>{userData.risk}</Text>
          )}
        </View>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.toggleRow}>
          <View style={styles.toggleLeft}>
            <Text style={styles.toggleEmoji}>🔔</Text>
            <Text style={styles.toggleLabel}>Notifications</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: COLORS.border, true: COLORS.secondary + '60' }}
            thumbColor={notifications ? COLORS.secondary : COLORS.gray}
          />
        </View>
        <View style={styles.toggleRow}>
          <View style={styles.toggleLeft}>
            <Text style={styles.toggleEmoji}>🌙</Text>
            <Text style={styles.toggleLabel}>Dark Mode</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: COLORS.border, true: COLORS.secondary + '60' }}
            thumbColor={darkMode ? COLORS.secondary : COLORS.gray}
          />
        </View>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Wealth Spring</Text>
        {[
          { icon: '🌱', text: 'Version 1.0.0' },
          { icon: '🔒', text: 'Your data stays on your device' },
          { icon: '💡', text: 'AI powered by rule-based finance logic' },
        ].map((item, i) => (
          <View key={i} style={styles.aboutRow}>
            <Text style={styles.aboutIcon}>{item.icon}</Text>
            <Text style={styles.aboutText}>{item.text}</Text>
          </View>
        ))}
      </View>

      {/* Reset */}
      <TouchableOpacity style={styles.resetBtn} onPress={handleReset} activeOpacity={0.8}>
        <Text style={styles.resetText}>🗑️ Reset & Start Over</Text>
      </TouchableOpacity>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 28,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatarLarge: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { color: COLORS.white, fontSize: 36, fontWeight: '800' },
  profileName: { fontSize: 22, fontWeight: '800', color: COLORS.primary },
  profileAge: { fontSize: 14, color: COLORS.gray, marginTop: 4, marginBottom: 12 },
  scoreBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20 },
  scoreText: { fontSize: 14, fontWeight: '700' },
  statsRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    ...SHADOW.small,
  },
  statEmoji: { fontSize: 20, marginBottom: 4 },
  statValue: { fontSize: 15, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 11, color: COLORS.gray, marginTop: 2 },
  section: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    ...SHADOW.small,
  },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.primary },
  editBtn: {
    backgroundColor: COLORS.primary + '10',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  editBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.primary },
  fieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  fieldLabel: { fontSize: 14, color: COLORS.gray },
  fieldValue: { fontSize: 14, fontWeight: '600', color: COLORS.primary },
  fieldInput: {
    fontSize: 14, fontWeight: '600', color: COLORS.secondary,
    borderBottomWidth: 1, borderBottomColor: COLORS.secondary,
    minWidth: 100, textAlign: 'right', paddingBottom: 2,
  },
  riskRow: { flexDirection: 'row', gap: 6 },
  riskChip: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 16, borderWidth: 1,
    borderColor: COLORS.border,
  },
  riskChipActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
  riskChipText: { fontSize: 12, fontWeight: '600', color: COLORS.gray },
  riskChipTextActive: { color: COLORS.white },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  toggleLeft: { flexDirection: 'row', alignItems: 'center' },
  toggleEmoji: { fontSize: 20, marginRight: 10 },
  toggleLabel: { fontSize: 14, fontWeight: '500', color: COLORS.primary },
  aboutRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  aboutIcon: { fontSize: 18, marginRight: 12 },
  aboutText: { fontSize: 14, color: COLORS.darkGray },
  resetBtn: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: COLORS.danger + '10',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.danger + '30',
  },
  resetText: { color: COLORS.danger, fontWeight: '700', fontSize: 15 },
});
