import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity
} from 'react-native';
import { COLORS, SHADOW } from '../utils/theme';

const TABS = ['Stocks', 'Mutual Funds', 'Govt Schemes'];

const INVESTMENTS = {
  Stocks: [
    { name: 'Reliance Industries', sector: 'Energy & Retail', risk: 'High', returns: '18-25%', duration: '3-5 yrs', emoji: '🏭', trending: true },
    { name: 'HDFC Bank', sector: 'Banking', risk: 'Medium', returns: '12-18%', duration: '2-4 yrs', emoji: '🏦', trending: false },
    { name: 'Infosys', sector: 'IT & Tech', risk: 'Medium', returns: '14-20%', duration: '2-5 yrs', emoji: '💻', trending: true },
    { name: 'TCS', sector: 'IT Services', risk: 'Low-Med', returns: '12-16%', duration: '2-4 yrs', emoji: '🖥️', trending: false },
    { name: 'Tata Motors', sector: 'Auto & EV', risk: 'High', returns: '20-30%', duration: '3-5 yrs', emoji: '🚗', trending: true },
  ],
  'Mutual Funds': [
    { name: 'Mirae Asset Large Cap', sector: 'Large Cap Equity', risk: 'Medium', returns: '13-17%', duration: '3-5 yrs', emoji: '📊', trending: true },
    { name: 'Axis Bluechip Fund', sector: 'Bluechip', risk: 'Low-Med', returns: '11-15%', duration: '3+ yrs', emoji: '🔵', trending: false },
    { name: 'SBI Small Cap Fund', sector: 'Small Cap', risk: 'High', returns: '20-28%', duration: '5-7 yrs', emoji: '🚀', trending: true },
    { name: 'ICICI Pru Balanced Adv', sector: 'Hybrid', risk: 'Low-Med', returns: '10-14%', duration: '2-4 yrs', emoji: '⚖️', trending: false },
    { name: 'Parag Parikh Flexi Cap', sector: 'Flexi Cap', risk: 'Medium', returns: '15-20%', duration: '5+ yrs', emoji: '🌍', trending: true },
  ],
  'Govt Schemes': [
    { name: 'Public Provident Fund', sector: 'Long-term Savings', risk: 'None', returns: '7.1%', duration: '15 yrs', emoji: '🏛️', trending: false },
    { name: 'National Pension System', sector: 'Retirement', risk: 'Low', returns: '8-12%', duration: 'Till 60', emoji: '🎖️', trending: false },
    { name: 'Sukanya Samriddhi Yojana', sector: 'Girl Child', risk: 'None', returns: '8.2%', duration: '21 yrs', emoji: '👧', trending: false },
    { name: 'Fixed Deposit (SBI)', sector: 'Banking', risk: 'None', returns: '6.5-7.5%', duration: '1-5 yrs', emoji: '💰', trending: false },
    { name: 'Sovereign Gold Bond', sector: 'Gold', risk: 'Low', returns: '8%+Gold', duration: '8 yrs', emoji: '🥇', trending: true },
  ],
};

const RISK_COLORS = {
  None: '#4CAF50',
  'Low': '#8BC34A',
  'Low-Med': '#FFC107',
  Medium: '#FF9800',
  High: '#F44336',
};

export default function InvestmentScreen({ userData }) {
  const [activeTab, setActiveTab] = useState('Stocks');
  const [expanded, setExpanded] = useState(null);

  const getRecommendation = (risk) => {
    if (userData.risk === 'Low') return ['Govt Schemes', 'Mutual Funds'].includes(activeTab) && risk !== 'High';
    if (userData.risk === 'Medium') return risk !== 'High' || activeTab === 'Mutual Funds';
    return true;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Invest Smart</Text>
        <Text style={styles.subtitle}>Curated for {userData.risk} risk profile</Text>
      </View>

      {/* Profile banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          💡 Based on your <Text style={styles.bannerHighlight}>{userData.risk} risk</Text> profile, we recommend{' '}
          {userData.risk === 'Low' ? 'Govt Schemes & Debt Funds' :
           userData.risk === 'Medium' ? 'Balanced Mutual Funds & Bluechip Stocks' :
           'Small Cap Stocks & Growth Funds'}
        </Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => { setActiveTab(tab); setExpanded(null); }}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab === 'Stocks' ? '📈' : tab === 'Mutual Funds' ? '🏦' : '🏛️'} {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Investment Cards */}
      {INVESTMENTS[activeTab].map((item, i) => {
        const recommended = getRecommendation(item.risk);
        const isExpanded = expanded === i;
        return (
          <TouchableOpacity
            key={i}
            style={[styles.card, recommended && styles.cardRecommended]}
            onPress={() => setExpanded(isExpanded ? null : i)}
            activeOpacity={0.8}
          >
            <View style={styles.cardTop}>
              <View style={styles.cardLeft}>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>
                <View>
                  <View style={styles.nameRow}>
                    <Text style={styles.cardName}>{item.name}</Text>
                    {item.trending && <Text style={styles.trendBadge}>🔥</Text>}
                    {recommended && <Text style={styles.recBadge}>★ Rec</Text>}
                  </View>
                  <Text style={styles.cardSector}>{item.sector}</Text>
                </View>
              </View>
              <Text style={styles.expandIcon}>{isExpanded ? '▲' : '▼'}</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statLabel}>Returns</Text>
                <Text style={[styles.statValue, { color: COLORS.secondary }]}>{item.returns}</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statLabel}>Duration</Text>
                <Text style={styles.statValue}>{item.duration}</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statLabel}>Risk</Text>
                <Text style={[styles.statValue, { color: RISK_COLORS[item.risk] || COLORS.warning }]}>
                  {item.risk}
                </Text>
              </View>
            </View>

            {isExpanded && (
              <View style={styles.expandedContent}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>🎯 Best For</Text>
                  <Text style={styles.infoValue}>
                    {item.risk === 'None' ? 'Capital preservation' :
                     item.risk === 'Low' || item.risk === 'Low-Med' ? 'Stable wealth building' :
                     item.risk === 'Medium' ? 'Balanced growth' : 'Aggressive growth'}
                  </Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>💡 Min Investment</Text>
                  <Text style={styles.infoValue}>
                    {activeTab === 'Stocks' ? '₹500 (1 share approx.)' :
                     activeTab === 'Mutual Funds' ? '₹500/month SIP' : '₹1,000'}
                  </Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>🔒 Tax Benefit</Text>
                  <Text style={styles.infoValue}>
                    {activeTab === 'Govt Schemes' ? 'Up to ₹1.5L under 80C' :
                     activeTab === 'Mutual Funds' ? 'ELSS saves up to ₹46,800' : 'LTCG @10% above ₹1L'}
                  </Text>
                </View>
                <TouchableOpacity style={styles.learnBtn}>
                  <Text style={styles.learnBtnText}>Learn More →</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        );
      })}

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.primary },
  subtitle: { fontSize: 14, color: COLORS.gray, marginTop: 2 },
  banner: {
    backgroundColor: COLORS.primary + '10',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.secondary,
  },
  bannerText: { fontSize: 13, color: COLORS.darkGray, lineHeight: 18 },
  bannerHighlight: { fontWeight: '700', color: COLORS.secondary },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 16, gap: 8 },
  tab: {
    flex: 1, paddingVertical: 8, paddingHorizontal: 4,
    borderRadius: 10, backgroundColor: COLORS.white,
    alignItems: 'center', borderWidth: 2, borderColor: COLORS.border,
  },
  tabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tabText: { fontSize: 11, fontWeight: '600', color: COLORS.gray, textAlign: 'center' },
  tabTextActive: { color: COLORS.white },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    ...SHADOW.small,
  },
  cardRecommended: { borderColor: COLORS.secondary + '40' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  cardLeft: { flexDirection: 'row', alignItems: 'flex-start', flex: 1 },
  cardEmoji: { fontSize: 28, marginRight: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  cardName: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  trendBadge: { fontSize: 14 },
  recBadge: {
    backgroundColor: COLORS.secondary + '20', color: COLORS.secondary,
    fontSize: 10, fontWeight: '700', paddingHorizontal: 6, paddingVertical: 2,
    borderRadius: 6,
  },
  cardSector: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  expandIcon: { fontSize: 12, color: COLORS.gray },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: { fontSize: 11, color: COLORS.gray, marginBottom: 2 },
  statValue: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  expandedContent: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  infoLabel: { fontSize: 13, color: COLORS.gray },
  infoValue: { fontSize: 13, fontWeight: '600', color: COLORS.primary, flex: 1, textAlign: 'right' },
  learnBtn: {
    backgroundColor: COLORS.primary + '10',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  learnBtnText: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
});
