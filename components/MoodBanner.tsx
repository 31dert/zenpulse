import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import colors from '../constants/colors';
import content from '../constants/content';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48; // 24px padding on each side

type MoodLevel = 'low' | 'medium' | 'high';

export default function MoodBanner() {
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);

  const moodOptions: MoodLevel[] = ['low', 'medium', 'high'];

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>{content.moodBanner.title}</Text>
      
      {/* Description */}
      <Text style={styles.description}>{content.moodBanner.description}</Text>
      
      {/* Mood Selector */}
      <View style={styles.moodSelector}>
        {moodOptions.map((mood) => (
          <TouchableOpacity
            key={mood}
            style={[
              styles.moodButton,
              selectedMood === mood && styles.moodButtonSelected,
            ]}
            onPress={() => setSelectedMood(mood)}
            activeOpacity={0.7}
          >
            <Text style={styles.moodEmoji}>
              {content.moodBanner.moods[mood]}
            </Text>
            <Text style={[
              styles.moodLabel,
              selectedMood === mood && styles.moodLabelSelected,
            ]}>
              {content.moodBanner.moodLabels[mood]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Banner Card */}
      <View style={styles.bannerCard}>
        <Image
          source={require('../assets/affirmation-card.png')}
          style={styles.bannerImage}
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerText}>
            {selectedMood 
              ? 'Ваша персональная аффирмация готова'
              : 'Выберите ваше настроение'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  description: {
    fontSize: 15,
    color: colors.text.secondary,
    marginBottom: 20,
    lineHeight: 22,
  },
  moodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 12,
  },
  moodButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.ui.border,
    shadowColor: colors.ui.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  moodButtonSelected: {
    borderColor: colors.primary.accent,
    backgroundColor: colors.ui.overlay,
    transform: [{ scale: 1.02 }],
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 6,
  },
  moodLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  moodLabelSelected: {
    color: colors.primary.accent,
  },
  bannerCard: {
    width: CARD_WIDTH,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.neutral.white,
    shadowColor: colors.ui.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(74, 20, 140, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  bannerText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.inverse,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});

