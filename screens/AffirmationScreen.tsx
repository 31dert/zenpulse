import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar,
  ScrollView,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import colors from '../constants/colors';
import { MoodLevel, moodToBackgroundImage } from '../constants/affirmations';

type RootStackParamList = {
  Paywall: undefined;
  MeditationHome: undefined;
  Affirmation: {
    mood: MoodLevel;
    affirmation: string;
    fromAPI: boolean;
  };
};

type AffirmationScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Affirmation'>;
  route: RouteProp<RootStackParamList, 'Affirmation'>;
};

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? RNStatusBar.currentHeight || 0 : 0;
const { height } = Dimensions.get('window');

export default function AffirmationScreen({ navigation, route }: AffirmationScreenProps) {
  const { mood, affirmation, fromAPI } = route.params;
  const backgroundImage = moodToBackgroundImage[mood];

  const handleClose = () => {
    navigation.navigate('MeditationHome');
  };

  const getMoodEmoji = () => {
    switch (mood) {
      case 'low': return '😔';
      case 'medium': return '😊';
      case 'high': return '😄';
      default: return '✨';
    }
  };

  const getMoodTitle = () => {
    switch (mood) {
      case 'low': return 'Поддержка';
      case 'medium': return 'Баланс';
      case 'high': return 'Радость';
      default: return 'Аффирмация';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ImageBackground
        source={backgroundImage}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Gradient Overlay */}
        <View style={styles.gradientOverlay} />

        {/* Close Button */}
        <TouchableOpacity
          style={[styles.closeButton, { top: STATUS_BAR_HEIGHT + 16 }]}
          onPress={handleClose}
          activeOpacity={0.8}
        >
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>

        {/* Content */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            {/* Mood Indicator */}
            <View style={styles.moodIndicator}>
              <Text style={styles.moodEmoji}>{getMoodEmoji()}</Text>
              <Text style={styles.moodTitle}>{getMoodTitle()}</Text>
            </View>

            {/* Affirmation Text */}
            <View style={styles.affirmationContainer}>
              <Text style={styles.affirmationQuote}>"</Text>
              <Text style={styles.affirmationText}>{affirmation}</Text>
              <Text style={styles.affirmationQuoteEnd}>"</Text>
            </View>

            {/* Decorative Elements */}
            <View style={styles.decorativeElements}>
              <View style={styles.decorativeDot} />
              <View style={[styles.decorativeDot, styles.decorativeDotCenter]} />
              <View style={styles.decorativeDot} />
            </View>

            {/* Source Indicator */}
            <Text style={styles.sourceText}>
              {fromAPI ? '✨ Создано с помощью AI' : '💜 Из нашей коллекции'}
            </Text>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.deep,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: height,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(74, 20, 140, 0.5)',
  },
  closeButton: {
    position: 'absolute',
    right: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  closeButtonText: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.text.inverse,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 60,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  moodIndicator: {
    alignItems: 'center',
    marginBottom: 40,
  },
  moodEmoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  moodTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.inverse,
    letterSpacing: 2,
    textTransform: 'uppercase',
    opacity: 0.9,
  },
  affirmationContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  affirmationQuote: {
    fontSize: 72,
    fontWeight: '800',
    color: 'rgba(255, 255, 255, 0.4)',
    lineHeight: 72,
    marginBottom: -20,
    alignSelf: 'flex-start',
  },
  affirmationText: {
    fontSize: 26,
    fontWeight: '600',
    color: colors.text.inverse,
    textAlign: 'center',
    lineHeight: 38,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    paddingHorizontal: 8,
  },
  affirmationQuoteEnd: {
    fontSize: 72,
    fontWeight: '800',
    color: 'rgba(255, 255, 255, 0.4)',
    lineHeight: 72,
    marginTop: -20,
    alignSelf: 'flex-end',
  },
  decorativeElements: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 32,
  },
  decorativeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  decorativeDotCenter: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  sourceText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
});

