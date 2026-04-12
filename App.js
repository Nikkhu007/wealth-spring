import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import OnboardingScreen from './screens/OnboardingScreen';
import DashboardScreen from './screens/DashboardScreen';
import BudgetScreen from './screens/BudgetScreen';
import InvestmentScreen from './screens/InvestmentScreen';
import AIAdvisorScreen from './screens/AIAdvisorScreen';
import ProfileScreen from './screens/ProfileScreen';
import AdvisorBookingScreen from './screens/AdvisorBookingScreen';

import { loadUserData } from './utils/storage';
import { COLORS } from './utils/theme';

const Tab = createBottomTabNavigator();

function TabIcon({ emoji, focused }) {
  return (
    <View style={[tabStyles.iconWrapper, focused && tabStyles.iconWrapperActive]}>
      <Text style={tabStyles.emoji}>{emoji}</Text>
    </View>
  );
}

const tabStyles = StyleSheet.create({
  iconWrapper: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  iconWrapperActive: {
    backgroundColor: COLORS.secondary + '20',
  },
  emoji: { fontSize: 20 },
});

export default function App() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await loadUserData();
      setUserData(data);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <Text style={styles.loaderLogo}>🌱</Text>
        <Text style={styles.loaderText}>Wealth Spring</Text>
        <ActivityIndicator color={COLORS.secondary} style={{ marginTop: 16 }} />
      </View>
    );
  }

  if (!userData) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar style="dark" />
          <OnboardingScreen onComplete={(data) => setUserData(data)} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarStyle: styles.tabBar,
            tabBarLabelStyle: styles.tabLabel,
            tabBarActiveTintColor: COLORS.secondary,
            tabBarInactiveTintColor: COLORS.gray,
            headerStyle: styles.header,
            headerTitleStyle: styles.headerTitle,
            headerTintColor: COLORS.white,
          }}
        >
          <Tab.Screen
            name="Home"
            options={{
              headerTitle: '🌱 Wealth Spring',
              tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
            }}
          >
            {() => <DashboardScreen userData={userData} />}
          </Tab.Screen>

          <Tab.Screen
            name="Budget"
            options={{
              headerTitle: '💰 Budget',
              tabBarIcon: ({ focused }) => <TabIcon emoji="📊" focused={focused} />,
            }}
          >
            {() => <BudgetScreen userData={userData} onUpdate={setUserData} />}
          </Tab.Screen>

          <Tab.Screen
            name="Invest"
            options={{
              headerTitle: '📈 Investments',
              tabBarIcon: ({ focused }) => <TabIcon emoji="📈" focused={focused} />,
            }}
          >
            {() => <InvestmentScreen userData={userData} />}
          </Tab.Screen>

          <Tab.Screen
            name="AI"
            options={{
              headerTitle: '🤖 AI Advisor',
              tabBarIcon: ({ focused }) => <TabIcon emoji="🤖" focused={focused} />,
            }}
          >
            {() => <AIAdvisorScreen userData={userData} />}
          </Tab.Screen>

          <Tab.Screen
            name="Profile"
            options={{
              headerTitle: '👤 Profile',
              tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} />,
            }}
          >
            {() => (
              <ProfileScreen
                userData={userData}
                onUpdate={setUserData}
                onReset={() => setUserData(null)}
              />
            )}
          </Tab.Screen>

          <Tab.Screen
            name="Advisor"
            options={{
              headerTitle: '👨‍💼 1-on-1 Advisor',
              tabBarIcon: ({ focused }) => <TabIcon emoji="🗓️" focused={focused} />,
            }}
          >
            {() => <AdvisorBookingScreen userData={userData} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderLogo: { fontSize: 60, marginBottom: 8 },
  loaderText: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.white,
  },
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#E8EDF2',
    height: 64,
    paddingTop: 6,
    paddingBottom: 8,
    elevation: 12,
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '600',
    marginTop: 2,
  },
  header: {
    backgroundColor: COLORS.primary,
    shadowColor: 'transparent',
    elevation: 0,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },
});
