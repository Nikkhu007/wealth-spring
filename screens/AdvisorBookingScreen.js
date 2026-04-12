import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, TextInput, Alert, Platform
} from 'react-native';
import { COLORS, SHADOW } from '../utils/theme';

const ADVISORS = [
  {
    id: 1,
    name: 'Priya Sharma',
    title: 'Certified Financial Planner',
    experience: '12 years',
    speciality: 'Wealth Building & Tax',
    rating: 4.9,
    reviews: 214,
    avatar: '👩‍💼',
    available: true,
    fee: 499,
    languages: ['English', 'Hindi'],
    slots: ['10:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    title: 'Investment Strategist',
    experience: '8 years',
    speciality: 'Stocks & Mutual Funds',
    rating: 4.8,
    reviews: 187,
    avatar: '👨‍💼',
    available: true,
    fee: 399,
    languages: ['English', 'Gujarati'],
    slots: ['9:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'],
  },
  {
    id: 3,
    name: 'Anita Rao',
    title: 'Retirement Specialist',
    experience: '15 years',
    speciality: 'Retirement & NPS',
    rating: 5.0,
    reviews: 302,
    avatar: '👩‍🏫',
    available: false,
    fee: 599,
    languages: ['English', 'Telugu', 'Kannada'],
    slots: [],
  },
  {
    id: 4,
    name: 'Vikram Joshi',
    title: 'Tax & Insurance Expert',
    experience: '10 years',
    speciality: 'Tax Planning & Insurance',
    rating: 4.7,
    reviews: 159,
    avatar: '🧑‍💼',
    available: true,
    fee: 349,
    languages: ['English', 'Marathi'],
    slots: ['11:00 AM', '12:00 PM', '3:00 PM'],
  },
];

const DATES = (() => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      label: i === 0 ? 'Today' : days[d.getDay()],
      date: d.getDate(),
      month: months[d.getMonth()],
      full: d.toDateString(),
    };
  });
})();

export default function AdvisorBookingScreen({ userData }) {
  const [selectedAdvisor, setSelectedAdvisor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [note, setNote] = useState('');
  const [step, setStep] = useState('list'); // list | book | confirm

  const handleBook = () => {
    if (!selectedSlot) {
      Alert.alert('Select a time slot', 'Please pick a time to continue.');
      return;
    }
    setStep('confirm');
  };

  const handleConfirm = () => {
    Alert.alert(
      '🎉 Booking Confirmed!',
      `Your session with ${selectedAdvisor.name} is booked for ${DATES[selectedDate].label}, ${DATES[selectedDate].date} ${DATES[selectedDate].month} at ${selectedSlot}.\n\nYou'll receive a confirmation shortly.`,
      [{ text: 'Great!', onPress: () => { setStep('list'); setSelectedAdvisor(null); setSelectedSlot(null); setNote(''); } }]
    );
  };

  if (step === 'confirm' && selectedAdvisor) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.pageTitle}>Confirm Booking</Text>

        <View style={styles.confirmCard}>
          <Text style={styles.confirmEmoji}>{selectedAdvisor.avatar}</Text>
          <Text style={styles.confirmName}>{selectedAdvisor.name}</Text>
          <Text style={styles.confirmTitle}>{selectedAdvisor.title}</Text>
        </View>

        {[
          { label: '📅 Date', value: `${DATES[selectedDate].label}, ${DATES[selectedDate].date} ${DATES[selectedDate].month}` },
          { label: '⏰ Time', value: selectedSlot },
          { label: '💬 Mode', value: 'Video Call (Google Meet)' },
          { label: '💰 Fee', value: `₹${selectedAdvisor.fee}` },
          { label: '👤 Client', value: userData.name },
        ].map((item, i) => (
          <View key={i} style={styles.confirmRow}>
            <Text style={styles.confirmLabel}>{item.label}</Text>
            <Text style={styles.confirmValue}>{item.value}</Text>
          </View>
        ))}

        {note.trim() ? (
          <View style={styles.notePreview}>
            <Text style={styles.notePreviewLabel}>📝 Your Note</Text>
            <Text style={styles.notePreviewText}>{note}</Text>
          </View>
        ) : null}

        <View style={styles.confirmActions}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep('book')} activeOpacity={0.8}>
            <Text style={styles.backBtnText}>← Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm} activeOpacity={0.85}>
            <Text style={styles.confirmBtnText}>Confirm & Pay ₹{selectedAdvisor.fee}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (step === 'book' && selectedAdvisor) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.bookHeader}>
          <TouchableOpacity onPress={() => setStep('list')} style={styles.backIcon}>
            <Text style={styles.backIconText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Book Session</Text>
        </View>

        {/* Advisor mini card */}
        <View style={styles.miniCard}>
          <Text style={styles.miniAvatar}>{selectedAdvisor.avatar}</Text>
          <View>
            <Text style={styles.miniName}>{selectedAdvisor.name}</Text>
            <Text style={styles.miniTitle}>{selectedAdvisor.title}</Text>
          </View>
          <Text style={styles.miniFee}>₹{selectedAdvisor.fee}</Text>
        </View>

        {/* Date picker */}
        <Text style={styles.sectionLabel}>Select Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}>
          {DATES.map((d, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.dateChip, selectedDate === i && styles.dateChipActive]}
              onPress={() => { setSelectedDate(i); setSelectedSlot(null); }}
              activeOpacity={0.8}
            >
              <Text style={[styles.dateDay, selectedDate === i && styles.dateDayActive]}>{d.label}</Text>
              <Text style={[styles.dateNum, selectedDate === i && styles.dateNumActive]}>{d.date}</Text>
              <Text style={[styles.dateMon, selectedDate === i && styles.dateMonActive]}>{d.month}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Time slots */}
        <Text style={styles.sectionLabel}>Available Slots</Text>
        <View style={styles.slotsGrid}>
          {selectedAdvisor.slots.map((slot, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.slotChip, selectedSlot === slot && styles.slotChipActive]}
              onPress={() => setSelectedSlot(slot)}
              activeOpacity={0.8}
            >
              <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextActive]}>
                {slot}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Session mode */}
        <Text style={styles.sectionLabel}>Session Mode</Text>
        <View style={styles.modeCard}>
          {[
            { icon: '📹', label: 'Video Call', desc: 'Google Meet link sent to email' },
            { icon: '📞', label: 'Phone Call', desc: 'Advisor calls your number' },
          ].map((mode, i) => (
            <View key={i} style={[styles.modeItem, i === 0 && styles.modeItemActive]}>
              <Text style={styles.modeIcon}>{mode.icon}</Text>
              <View>
                <Text style={styles.modeLabel}>{mode.label}</Text>
                <Text style={styles.modeDesc}>{mode.desc}</Text>
              </View>
              {i === 0 && <Text style={styles.modeCheck}>✓</Text>}
            </View>
          ))}
        </View>

        {/* Note */}
        <Text style={styles.sectionLabel}>Add a Note (optional)</Text>
        <View style={styles.noteBox}>
          <TextInput
            style={styles.noteInput}
            placeholder="e.g. I want to discuss my investment strategy for ₹50K savings..."
            placeholderTextColor={COLORS.gray}
            multiline
            numberOfLines={3}
            value={note}
            onChangeText={setNote}
          />
        </View>

        <TouchableOpacity style={styles.bookBtn} onPress={handleBook} activeOpacity={0.85}>
          <Text style={styles.bookBtnText}>Proceed to Confirm →</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    );
  }

  // Advisor list
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Talk to an Expert 👨‍💼</Text>
        <Text style={styles.heroSub}>Get personalized advice from certified financial advisors</Text>
        <View style={styles.heroBadges}>
          {['✅ SEBI Registered', '🔒 Confidential', '💬 30 min session'].map((b, i) => (
            <View key={i} style={styles.badge}>
              <Text style={styles.badgeText}>{b}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* How it works */}
      <View style={styles.howCard}>
        <Text style={styles.sectionLabel}>How it works</Text>
        {[
          { step: '1', text: 'Pick an advisor & time slot' },
          { step: '2', text: 'Pay the session fee securely' },
          { step: '3', text: 'Get a video/call link on email' },
          { step: '4', text: 'Have your 1-on-1 session!' },
        ].map((item, i) => (
          <View key={i} style={styles.howRow}>
            <View style={styles.stepBubble}><Text style={styles.stepNum}>{item.step}</Text></View>
            <Text style={styles.stepText}>{item.text}</Text>
          </View>
        ))}
      </View>

      {/* Advisors */}
      <Text style={[styles.sectionLabel, { paddingHorizontal: 16 }]}>Our Advisors</Text>

      {ADVISORS.map((advisor) => (
        <View key={advisor.id} style={[styles.advisorCard, !advisor.available && styles.advisorCardDisabled]}>
          <View style={styles.advisorTop}>
            <View style={styles.advisorAvatarWrap}>
              <Text style={styles.advisorAvatar}>{advisor.avatar}</Text>
              <View style={[styles.onlineDot, { backgroundColor: advisor.available ? COLORS.secondary : COLORS.gray }]} />
            </View>
            <View style={styles.advisorInfo}>
              <Text style={styles.advisorName}>{advisor.name}</Text>
              <Text style={styles.advisorTitle}>{advisor.title}</Text>
              <Text style={styles.advisorExp}>📊 {advisor.speciality} · {advisor.experience}</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.star}>⭐</Text>
                <Text style={styles.ratingVal}>{advisor.rating}</Text>
                <Text style={styles.ratingCount}>({advisor.reviews} reviews)</Text>
              </View>
            </View>
          </View>

          <View style={styles.advisorMeta}>
            <View style={styles.langRow}>
              {advisor.languages.map((l, i) => (
                <View key={i} style={styles.langChip}>
                  <Text style={styles.langText}>{l}</Text>
                </View>
              ))}
            </View>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Session fee</Text>
              <Text style={styles.feeVal}>₹{advisor.fee}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.bookNowBtn, !advisor.available && styles.bookNowBtnDisabled]}
            onPress={() => { if (advisor.available) { setSelectedAdvisor(advisor); setStep('book'); } }}
            disabled={!advisor.available}
            activeOpacity={0.85}
          >
            <Text style={[styles.bookNowText, !advisor.available && styles.bookNowTextDisabled]}>
              {advisor.available ? 'Book Session →' : 'Not Available'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  pageTitle: { fontSize: 22, fontWeight: '800', color: COLORS.primary, padding: 16 },
  hero: {
    backgroundColor: COLORS.primary,
    padding: 20,
    paddingTop: 12,
  },
  heroTitle: { fontSize: 24, fontWeight: '800', color: COLORS.white, marginBottom: 6 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 14 },
  heroBadges: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: { color: COLORS.white, fontSize: 12, fontWeight: '500' },
  howCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    margin: 16,
    padding: 16,
    ...SHADOW.small,
  },
  sectionLabel: { fontSize: 15, fontWeight: '700', color: COLORS.primary, marginBottom: 12 },
  howRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  stepBubble: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: COLORS.secondary + '20',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  stepNum: { color: COLORS.secondary, fontWeight: '800', fontSize: 13 },
  stepText: { fontSize: 14, color: COLORS.darkGray },
  advisorCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    ...SHADOW.small,
  },
  advisorCardDisabled: { opacity: 0.6 },
  advisorTop: { flexDirection: 'row', marginBottom: 12 },
  advisorAvatarWrap: { position: 'relative', marginRight: 12 },
  advisorAvatar: { fontSize: 44 },
  onlineDot: {
    position: 'absolute', bottom: 2, right: 2,
    width: 12, height: 12, borderRadius: 6,
    borderWidth: 2, borderColor: COLORS.white,
  },
  advisorInfo: { flex: 1 },
  advisorName: { fontSize: 17, fontWeight: '800', color: COLORS.primary },
  advisorTitle: { fontSize: 13, color: COLORS.secondary, fontWeight: '600', marginBottom: 2 },
  advisorExp: { fontSize: 12, color: COLORS.gray, marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  star: { fontSize: 12, marginRight: 3 },
  ratingVal: { fontSize: 13, fontWeight: '700', color: COLORS.primary, marginRight: 4 },
  ratingCount: { fontSize: 12, color: COLORS.gray },
  advisorMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  langRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  langChip: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  langText: { fontSize: 11, color: COLORS.darkGray, fontWeight: '500' },
  feeRow: { alignItems: 'flex-end' },
  feeLabel: { fontSize: 11, color: COLORS.gray },
  feeVal: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  bookNowBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    ...SHADOW.small,
  },
  bookNowBtnDisabled: { backgroundColor: COLORS.lightGray },
  bookNowText: { color: COLORS.white, fontWeight: '700', fontSize: 15 },
  bookNowTextDisabled: { color: COLORS.gray },
  // Book screen
  bookHeader: { flexDirection: 'row', alignItems: 'center', paddingTop: 8 },
  backIcon: { padding: 16 },
  backIconText: { fontSize: 22, color: COLORS.primary, fontWeight: '700' },
  miniCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 20,
    padding: 14,
    gap: 12,
    ...SHADOW.small,
  },
  miniAvatar: { fontSize: 36 },
  miniName: { fontSize: 16, fontWeight: '700', color: COLORS.primary },
  miniTitle: { fontSize: 12, color: COLORS.gray },
  miniFee: { marginLeft: 'auto', fontSize: 18, fontWeight: '800', color: COLORS.secondary },
  dateScroll: { marginBottom: 20 },
  dateChip: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: COLORS.border,
    minWidth: 64,
  },
  dateChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dateDay: { fontSize: 11, fontWeight: '600', color: COLORS.gray },
  dateDayActive: { color: 'rgba(255,255,255,0.7)' },
  dateNum: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  dateNumActive: { color: COLORS.white },
  dateMon: { fontSize: 11, color: COLORS.gray },
  dateMonActive: { color: 'rgba(255,255,255,0.7)' },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 20,
  },
  slotChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.border,
    ...SHADOW.small,
  },
  slotChipActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
  slotText: { fontSize: 14, fontWeight: '600', color: COLORS.primary },
  slotTextActive: { color: COLORS.white },
  modeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginHorizontal: 16,
    overflow: 'hidden',
    marginBottom: 20,
    ...SHADOW.small,
  },
  modeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  modeItemActive: { backgroundColor: COLORS.secondary + '10' },
  modeIcon: { fontSize: 24 },
  modeLabel: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
  modeDesc: { fontSize: 12, color: COLORS.gray },
  modeCheck: { marginLeft: 'auto', color: COLORS.secondary, fontWeight: '800', fontSize: 16 },
  noteBox: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 20,
    ...SHADOW.small,
  },
  noteInput: {
    padding: 14,
    fontSize: 14,
    color: COLORS.primary,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  bookBtn: {
    backgroundColor: COLORS.secondary,
    borderRadius: 14,
    marginHorizontal: 16,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOW.medium,
  },
  bookBtnText: { color: COLORS.white, fontWeight: '700', fontSize: 16 },
  // Confirm screen
  confirmCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    ...SHADOW.medium,
  },
  confirmEmoji: { fontSize: 52, marginBottom: 8 },
  confirmName: { fontSize: 20, fontWeight: '800', color: COLORS.white },
  confirmTitle: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  confirmRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    ...SHADOW.small,
  },
  confirmLabel: { fontSize: 14, color: COLORS.gray },
  confirmValue: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
  notePreview: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.secondary,
    ...SHADOW.small,
  },
  notePreviewLabel: { fontSize: 12, color: COLORS.gray, marginBottom: 4 },
  notePreviewText: { fontSize: 14, color: COLORS.primary },
  confirmActions: { flexDirection: 'row', gap: 12, marginTop: 12 },
  backBtn: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  backBtnText: { color: COLORS.primary, fontWeight: '700', fontSize: 15 },
  confirmBtn: {
    flex: 2,
    backgroundColor: COLORS.secondary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    ...SHADOW.medium,
  },
  confirmBtnText: { color: COLORS.white, fontWeight: '700', fontSize: 15 },
});
