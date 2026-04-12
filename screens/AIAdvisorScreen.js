import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TextInput, TouchableOpacity, KeyboardAvoidingView, Platform
} from 'react-native';
import { COLORS, SHADOW } from '../utils/theme';

const SUGGESTIONS = [
  'How should I invest my savings?',
  'Am I saving enough?',
  'How to reduce expenses?',
  'What is SIP investment?',
  'Should I buy stocks or mutual funds?',
  'How to build emergency fund?',
];

function getAIResponse(message, userData) {
  const msg = message.toLowerCase();
  const savings = userData.income - userData.expenses;
  const savingsRate = userData.income > 0 ? (savings / userData.income * 100).toFixed(1) : 0;

  if (msg.includes('sip') || msg.includes('systematic')) {
    return `📈 A SIP (Systematic Investment Plan) lets you invest a fixed amount monthly in mutual funds.\n\nBased on your savings of ₹${savings.toLocaleString('en-IN')}/month, I'd suggest starting a SIP of ₹${Math.round(savings * 0.4).toLocaleString('en-IN')} — about 40% of your savings.\n\nThis builds wealth through rupee-cost averaging. Even ₹500/month compounds significantly over 10 years! 🌱`;
  }

  if (msg.includes('emergency') || msg.includes('fund')) {
    const target = userData.income * 6;
    const months = savings > 0 ? Math.ceil(target / savings) : 'N/A';
    return `🛡️ An emergency fund = 6 months of expenses (₹${(userData.expenses * 6).toLocaleString('en-IN')}).\n\nYour current goal target: ₹${target.toLocaleString('en-IN')}\n\nAt your current savings rate, you can build it in ~${months} months. Park it in a high-yield FD or liquid mutual fund for easy access.`;
  }

  if (msg.includes('saving') || msg.includes('enough')) {
    if (parseFloat(savingsRate) < 0) {
      return `⚠️ You're currently spending ₹${Math.abs(savings).toLocaleString('en-IN')} MORE than you earn!\n\nThis is urgent. Top 3 actions:\n1. Identify and cut non-essential expenses\n2. Look for additional income sources\n3. Track daily spending with the Budget tab\n\nShall I analyze your spending categories?`;
    } else if (parseFloat(savingsRate) < 20) {
      return `📉 Your savings rate is ${savingsRate}% — below the recommended 20%.\n\nYou save ₹${savings.toLocaleString('en-IN')}/month. To reach 20%, target ₹${Math.round(userData.income * 0.2).toLocaleString('en-IN')}/month in savings.\n\nGap: ₹${(Math.round(userData.income * 0.2) - savings).toLocaleString('en-IN')} — achievable by trimming entertainment, dining, or shopping. 💪`;
    } else if (parseFloat(savingsRate) >= 40) {
      return `🎉 Excellent! ${savingsRate}% savings rate — you're in the top tier!\n\nYou save ₹${savings.toLocaleString('en-IN')}/month. Here's how to optimize:\n• 50% → Investments (stocks/MF)\n• 30% → Emergency fund\n• 20% → Liquid savings\n\nWith ${userData.risk} risk tolerance, I'd push more toward ${userData.risk === 'High' ? 'equity SIPs' : 'balanced funds'}.`;
    } else {
      return `✅ Your savings rate is ${savingsRate}% — solid! You save ₹${savings.toLocaleString('en-IN')}/month.\n\nThe 50-30-20 rule suggests:\n• 50% needs: ₹${Math.round(userData.income * 0.5).toLocaleString('en-IN')}\n• 30% wants: ₹${Math.round(userData.income * 0.3).toLocaleString('en-IN')}\n• 20% savings: ₹${Math.round(userData.income * 0.2).toLocaleString('en-IN')}\n\nYou're doing well. Consider investing your surplus!`;
    }
  }

  if (msg.includes('reduce') || msg.includes('expenses') || msg.includes('cut') || msg.includes('spending')) {
    return `✂️ Smart move! Here are proven ways to cut expenses:\n\n1. 🍱 Meal prep instead of ordering out — saves ₹3-5K/month\n2. 📱 Review subscriptions — cancel unused ones\n3. 🚌 Use public transport 2-3 days/week\n4. 🛒 Buy groceries in bulk\n5. 💡 Switch to LED, unplug standby devices\n\nHead to the Budget tab to track each category. Even a 10% cut frees up ₹${Math.round(userData.expenses * 0.1).toLocaleString('en-IN')} monthly!`;
  }

  if (msg.includes('invest') || msg.includes('stock') || msg.includes('mutual')) {
    if (userData.risk === 'Low') {
      return `🛡️ For your Low risk profile, here's my recommendation:\n\n1. PPF (Public Provident Fund) — 7.1% guaranteed, tax-free\n2. FD ladder — spread across 1, 2, 3 year FDs\n3. Debt mutual funds — better than FD post-tax\n4. Sovereign Gold Bonds — safe + 2.5% extra interest\n\nAvoid direct stocks for now. Build your ₹${savings.toLocaleString('en-IN')}/month steadily. 🌱`;
    } else if (userData.risk === 'Medium') {
      return `⚖️ For Medium risk profile, a balanced approach:\n\n• 40% → Bluechip/Large Cap Mutual Funds\n• 30% → PPF or Debt Funds\n• 20% → 3-4 quality stocks (HDFC, Infosys, TCS)\n• 10% → Gold/Sovereign bonds\n\nStart with ₹${Math.round(savings * 0.5).toLocaleString('en-IN')}/month SIP in Axis Bluechip or Mirae Asset. 📊`;
    } else {
      return `🚀 High risk profile — let's go aggressive:\n\n• 50% → Small/Mid Cap Mutual Funds\n• 30% → Direct Equity (diversified across 5-8 stocks)\n• 10% → International funds\n• 10% → Emergency liquid fund\n\nInvest ₹${Math.round(savings * 0.6).toLocaleString('en-IN')}/month. Compounding magic kicks in after 5+ years. Stay invested through market dips! 💪`;
    }
  }

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return `Hello ${userData.name}! 👋 I'm your AI financial advisor.\n\nI can help you with:\n• Investment strategies\n• Saving tips\n• Budget optimization\n• Understanding financial products\n\nWhat would you like to know today?`;
  }

  if (msg.includes('tax') || msg.includes('80c') || msg.includes('deduction')) {
    return `💼 Tax Saving 101 for you:\n\nSection 80C (₹1.5L limit):\n• PPF, ELSS Mutual Funds, EPF\n• LIC premium, NSC, Home loan principal\n\nOther deductions:\n• 80D: Health insurance (₹25K)\n• 24B: Home loan interest (₹2L)\n• NPS: Additional ₹50K under 80CCD\n\nMaximizing 80C alone saves ₹46,800 in tax! 🎯`;
  }

  if (msg.includes('goal') || msg.includes('retire') || msg.includes('plan')) {
    const yearsToRetire = Math.max(60 - userData.age, 5);
    return `🎯 Financial Planning for ${userData.name}:\n\nAge: ${userData.age} | Years to retirement: ~${yearsToRetire}\n\nMilestone targets:\n• Age 30: 1x annual income saved\n• Age 40: 3x annual income\n• Age 50: 6x annual income\n• Retirement: 10x annual income\n\nYour target corpus: ₹${(userData.income * 12 * 10).toLocaleString('en-IN')}\n\nStart a monthly SIP of ₹${Math.round(savings * 0.4).toLocaleString('en-IN')} now — time is your biggest asset! ⏰`;
  }

  return `🤔 Good question! Let me address that.\n\nBased on your profile:\n• Income: ₹${userData.income.toLocaleString('en-IN')}/month\n• Savings: ₹${savings.toLocaleString('en-IN')}/month (${savingsRate}%)\n• Risk: ${userData.risk}\n\nI'd recommend focusing on building your emergency fund first, then systematically investing. Try asking me about specific topics like investments, tax saving, or expense reduction for detailed advice! 💡`;
}

export default function AIAdvisorScreen({ userData }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: `Hi ${userData.name}! 👋 I'm Sage, your AI financial advisor.\n\nI've analyzed your profile — you earn ₹${userData.income.toLocaleString('en-IN')}/month with a ${userData.risk.toLowerCase()} risk appetite.\n\nAsk me anything about saving, investing, or budgeting!`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const sendMessage = (text) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    const userMsg = {
      id: Date.now(),
      type: 'user',
      text: msgText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg = {
        id: Date.now() + 1,
        type: 'ai',
        text: getAIResponse(msgText, userData),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.aiAvatar}>
          <Text style={styles.aiAvatarText}>🤖</Text>
        </View>
        <View>
          <Text style={styles.aiName}>Sage AI</Text>
          <View style={styles.onlineDot}>
            <View style={styles.dot} />
            <Text style={styles.onlineText}>Online</Text>
          </View>
        </View>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={styles.messages}
        contentContainerStyle={{ paddingVertical: 12, paddingHorizontal: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(msg => (
          <View key={msg.id} style={[styles.msgRow, msg.type === 'user' && styles.msgRowUser]}>
            {msg.type === 'ai' && (
              <View style={styles.msgAvatar}>
                <Text style={{ fontSize: 16 }}>🤖</Text>
              </View>
            )}
            <View style={[styles.bubble, msg.type === 'user' ? styles.bubbleUser : styles.bubbleAI]}>
              <Text style={[styles.bubbleText, msg.type === 'user' && styles.bubbleTextUser]}>
                {msg.text}
              </Text>
              <Text style={[styles.msgTime, msg.type === 'user' && { color: 'rgba(255,255,255,0.6)' }]}>
                {msg.time}
              </Text>
            </View>
          </View>
        ))}

        {isTyping && (
          <View style={styles.msgRow}>
            <View style={styles.msgAvatar}>
              <Text style={{ fontSize: 16 }}>🤖</Text>
            </View>
            <View style={styles.typingBubble}>
              <Text style={styles.typingText}>Sage is thinking...</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Suggestions */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.suggestions}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      >
        {SUGGESTIONS.map((s, i) => (
          <TouchableOpacity
            key={i}
            style={styles.suggestion}
            onPress={() => sendMessage(s)}
            activeOpacity={0.7}
          >
            <Text style={styles.suggestionText}>{s}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Ask Sage anything..."
          placeholderTextColor={COLORS.gray}
          multiline
          maxLength={300}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]}
          onPress={() => sendMessage()}
          disabled={!input.trim()}
          activeOpacity={0.8}
        >
          <Text style={styles.sendIcon}>→</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...SHADOW.small,
  },
  aiAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.primary + '15',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  aiAvatarText: { fontSize: 22 },
  aiName: { fontSize: 16, fontWeight: '700', color: COLORS.primary },
  onlineDot: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.secondary, marginRight: 4 },
  onlineText: { fontSize: 12, color: COLORS.secondary, fontWeight: '500' },
  messages: { flex: 1 },
  msgRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-end' },
  msgRowUser: { justifyContent: 'flex-end' },
  msgAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.primary + '10',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 8,
  },
  bubble: {
    maxWidth: '78%',
    borderRadius: 16,
    padding: 12,
  },
  bubbleAI: {
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
    ...SHADOW.small,
  },
  bubbleUser: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  bubbleText: { fontSize: 14, color: COLORS.primary, lineHeight: 20 },
  bubbleTextUser: { color: COLORS.white },
  msgTime: { fontSize: 10, color: COLORS.gray, marginTop: 4, alignSelf: 'flex-end' },
  typingBubble: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    padding: 12,
    ...SHADOW.small,
  },
  typingText: { fontSize: 13, color: COLORS.gray, fontStyle: 'italic' },
  suggestions: { maxHeight: 44, paddingVertical: 8 },
  suggestion: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.secondary + '40',
  },
  suggestionText: { fontSize: 12, color: COLORS.secondary, fontWeight: '600' },
  inputRow: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.primary,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sendBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: COLORS.border },
  sendIcon: { color: COLORS.white, fontSize: 18, fontWeight: '700' },
});
