import React, { useState } from 'react';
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
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MoodBanner from '../components/MoodBanner';
import MeditationCard from '../components/MeditationCard';
import PlaceholderCard from '../components/PlaceholderCard';
import { usePremium } from '../context/PremiumContext';
import { generateAffirmation } from '../services/openrouter';
import { MoodLevel } from '../constants/affirmations';
import colors from '../constants/colors';
import content from '../constants/content';

type RootStackParamList = {
  Paywall: undefined;
  MeditationHome: undefined;
  Affirmation: {
    mood: MoodLevel;
    affirmation: string;
    fromAPI: boolean;
  };
};

type MeditationHomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MeditationHome'>;
};

// Get the status bar height for proper padding on Android
const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? RNStatusBar.currentHeight || 0 : 0;

export default function MeditationHomeScreen({ navigation }: MeditationHomeScreenProps) {
  const { isPremium } = usePremium();
  const [isLoadingAffirmation, setIsLoadingAffirmation] = useState(false);

  const handlePressLocked = () => {
    navigation.navigate('Paywall');
  };

  const handleMoodSelect = async (mood: MoodLevel) => {
    setIsLoadingAffirmation(true);
    
    try {
      const result = await generateAffirmation(mood);
      
      // Navigate to Affirmation screen with the result
      navigation.navigate('Affirmation', {
        mood,
        affirmation: result.text,
        fromAPI: result.fromAPI,
      });
    } catch (error) {
      console.error('Error in handleMoodSelect:', error);
    } finally {
      setIsLoadingAffirmation(false);
    }
  };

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
          <MoodBanner 
            locked={!isPremium}
            onPressLocked={handlePressLocked}
            onMoodSelect={isPremium ? handleMoodSelect : undefined}
            isLoading={isLoadingAffirmation}
          />

          {/* Meditation Sessions Section */}
          <View style={styles.sessionsSection}>
            <Text style={styles.sectionTitle}>Медитации</Text>
            <View style={styles.cardsGrid}>
              {content.meditationSessions.map((session, index) => {
                const isLocked = !isPremium && index >= 2; // First 2 cards (index 0, 1) are free
                return (
                  <MeditationCard
                    key={session.id}
                    title={session.title}
                    duration={session.duration}
                    image={session.image}
                    locked={isLocked}
                    onPress={isLocked ? handlePressLocked : undefined}
                  />
                );
              })}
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

