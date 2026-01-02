import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  SafeAreaView,
  Text,
  Platform,
  StatusBar as RNStatusBar,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import MoodBanner from '../components/MoodBanner';
import MeditationCard from '../components/MeditationCard';
import PlaceholderCard from '../components/PlaceholderCard';
import colors from '../constants/colors';
import content from '../constants/content';

// Get the status bar height for proper padding on Android
const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? RNStatusBar.currentHeight || 0 : 0;

export default function MeditationHomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.greeting}>Добро пожаловать</Text>
            <Text style={styles.subtitle}>Начните свой путь к спокойствию</Text>
          </View>

          {/* Mood Banner Section */}
          <MoodBanner />

          {/* Meditation Sessions Section */}
          <View style={styles.sessionsSection}>
            <Text style={styles.sectionTitle}>Медитации</Text>
            <View style={styles.cardsGrid}>
              {content.meditationSessions.map((session) => (
                <MeditationCard
                  key={session.id}
                  title={session.title}
                  duration={session.duration}
                  image={session.image}
                />
              ))}
              <PlaceholderCard />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.ui.background,
    paddingTop: STATUS_BAR_HEIGHT,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 28,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text.primary,
    marginBottom: 6,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  sessionsSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

