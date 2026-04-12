import React, { useMemo } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Dimensions
} from 'react-native';
import { COLORS, SIZES, SHADOW } from '../utils/theme';

const { width } = Dimensions.get('window');

function MiniBarChart({ data, labels }) {
  const max = Math.max(...data);
  return (
    <View style={chartStyles.container}>
      {data.map((val, i) => (
        <View key={i} style={chartStyles.barGroup}>
          <View style={chartStyles.barWrapper}>
            <View
              style={[
                chartStyles.bar,
                {
                  height: Math.max(4, (val / max) * 80),
                  backgroundColor: i === data.length - 1 ? COLORS.secondary : COLORS.primary + '40',
                },
              ]}
            />
          </View>
          <Text style={chartStyles.label}>{labels[i]}</Text>
        </View>
      ))}
    </View>
  );
}

const chartStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
    paddingTop: 16,
  },
  barGroup: { alignItems: 'center', flex: 1 },
  barWrapper: { height: 80, justifyContent: 'flex-end' },
  bar: { width: 18, borderRadius: 6 },
  label: { fontSize: 10, color: COLORS.gray, marginTop: 4, fontWeight: '500' },
});

export default function DashboardScreen({ userData }) {
  const savings = userData.income - userData.expenses;
  const savingsRate = userData.income > 0 ? (savings / userData.income) * 100 : 0;
  const goalProgress = Math.min(100, (userData.savedAmount / userData.goal) * 100);

  const alert = useMemo(() => {
    if (savingsRate < 0) return { msg: '⚠️ You\'re spending more than you earn!', color: COLORS.danger };
    if (savingsRate < 20) return { msg: '📉 Low savings rate. Try cutting expenses.', color: COLORS.warning };
    if (savingsRate >= 40) return { msg: '🎉 Excellent savings! Consider investing more.', color: COLORS.secondary };
    return { msg: '✅ Good savings habit. Keep it up!', color: COLORS.primary };
  }, [savingsRate]);

  const monthLabels = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
  const mockSavings = [
    savings * 0.7, savings * 0.8, savings * 0.75,
    savings * 0.9, savings * 0.85, savings
  ].map(v => Math.max(100, v));

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning,</Text>
          <Text style={styles.name}>{userData.name} 👋</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{userData.name[0]?.toUpperCase()}</Text>
        </View>
      </View>

      {/* Net Worth Card */}
      <View style={styles.heroCard}>
        <Text style={styles.heroLabel}>Monthly Net Savings</Text>
        <Text style={[styles.heroValue, { color: savings >= 0 ? COLORS.secondary : COLORS.danger }]}>
          ₹{Math.abs(savings).toLocaleString('en-IN')}
        </Text>
        <Text style={styles.heroSub}>
          {savingsRate.toFixed(1)}% savings rate · ₹{userData.income.toLocaleString('en-IN')} income
        </Text>

        {/* Alert */}
        <View style={[styles.alertBox, { borderLeftColor: alert.color }]}>
          <Text style={[styles.alertText, { color: alert.color }]}>{alert.msg}</Text>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { flex: 1, marginRight: 8 }]}>
          <Text style={styles.statEmoji}>💸</Text>
          <Text style={styles.statValue}>₹{userData.expenses.toLocaleString('en-IN')}</Text>
          <Text style={styles.statLabel}>Expenses</Text>
        </View>
        <View style={[styles.statCard, { flex: 1 }]}>
          <Text style={styles.statEmoji}>⚡</Text>
          <Text style={styles.statValue}>{userData.risk}</Text>
          <Text style={styles.statLabel}>Risk Profile</Text>
        </View>
      </View>

      {/* Goal Progress */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Emergency Fund Goal</Text>
          <Text style={styles.cardBadge}>{goalProgress.toFixed(0)}%</Text>
        </View>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${goalProgress}%` }]} />
        </View>
        <View style={styles.progressLabels}>
          <Text style={styles.progressText}>₹{userData.savedAmount.toLocaleString('en-IN')} saved</Text>
          <Text style={styles.progressText}>Goal: ₹{userData.goal.toLocaleString('en-IN')}</Text>
        </View>
      </View>

      {/* Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Savings Trend</Text>
        <MiniBarChart data={mockSavings} labels={monthLabels} />
      </View>

      {/* Quick Actions */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Tips</Text>
        {[
          { icon: '🎯', tip: `Save ₹${(savings * 0.3).toFixed(0)} more to hit 40% rate` },
          { icon: '📈', tip: `${userData.risk} risk profile — ${userData.risk === 'Low' ? 'FDs & bonds suit you' : userData.risk === 'Medium' ? 'Balanced funds recommended' : 'Equity SIPs are ideal'}` },
          { icon: '🏦', tip: 'Set up auto-debit SIP on salary day' },
        ].map((item, i) => (
          <View key={i} style={styles.tipRow}>
            <Text style={styles.tipIcon}>{item.icon}</Text>
            <Text style={styles.tipText}>{item.tip}</Text>
          </View>
        ))}
      </View>

      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: { fontSize: 14, color: COLORS.gray },
  name: { fontSize: 22, fontWeight: '800', color: COLORS.primary },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.secondary,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: COLORS.white, fontWeight: '800', fontSize: 18 },
  heroCard: {
    margin: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 24,
    ...SHADOW.medium,
  },
  heroLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: '500', marginBottom: 4 },
  heroValue: { fontSize: 40, fontWeight: '800', marginBottom: 4 },
  heroSub: { color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 16 },
  alertBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
  },
  alertText: { fontSize: 13, fontWeight: '600' },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 0 },
  statCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    ...SHADOW.small,
  },
  statEmoji: { fontSize: 24, marginBottom: 8 },
  statValue: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  statLabel: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 12,
    ...SHADOW.small,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.primary },
  cardBadge: {
    backgroundColor: COLORS.secondary + '20',
    color: COLORS.secondary,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    fontSize: 13,
    fontWeight: '700',
  },
  progressBg: { backgroundColor: COLORS.lightGray, borderRadius: 8, height: 10, marginBottom: 8 },
  progressFill: {
    height: 10, borderRadius: 8,
    backgroundColor: COLORS.secondary,
    minWidth: 8,
  },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  progressText: { fontSize: 12, color: COLORS.gray },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  tipIcon: { fontSize: 18, marginRight: 12, marginTop: 1 },
  tipText: { fontSize: 14, color: COLORS.darkGray, flex: 1, lineHeight: 20 },
});
