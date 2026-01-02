import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import colors from '../constants/colors';
import content from '../constants/content';
import { MoodLevel } from '../constants/affirmations';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48; // 24px padding on each side

interface MoodBannerProps {
  locked?: boolean;
  onPressLocked?: () => void;
  onMoodSelect?: (mood: MoodLevel) => void;
  isLoading?: boolean;
}

export default function MoodBanner({ locked = false, onPressLocked, onMoodSelect, isLoading = false }: MoodBannerProps) {
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);

  const moodOptions: MoodLevel[] = ['low', 'medium', 'high'];

  const handleMoodPress = (mood: MoodLevel) => {
    if (locked || isLoading) return;
    setSelectedMood(mood);
    if (onMoodSelect) {
      onMoodSelect(mood);
    }
  };

  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={locked ? onPressLocked : undefined}
      activeOpacity={locked ? 0.8 : 1}
      disabled={!locked}
    >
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
              locked && styles.moodButtonLocked,
              isLoading && styles.moodButtonDisabled,
            ]}
            onPress={() => handleMoodPress(mood)}
            activeOpacity={locked || isLoading ? 1 : 0.7}
            disabled={locked || isLoading}
          >
            <Text style={[
              styles.moodEmoji,
              locked && styles.moodEmojiLocked,
            ]}>
              {content.moodBanner.moods[mood]}
            </Text>
            <Text style={[
              styles.moodLabel,
              selectedMood === mood && styles.moodLabelSelected,
              locked && styles.moodLabelLocked,
            ]}>
              {content.moodBanner.moodLabels[mood]}
            </Text>
            {locked && (
              <View style={styles.moodButtonLockOverlay}>
                <Text style={styles.moodButtonLockIcon}>🔒</Text>
              </View>
            )}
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
        
        {/* Locked Overlay */}
        {locked && (
          <View style={styles.lockedOverlay}>
            <View style={styles.lockIcon}>
              <Text style={styles.lockIconText}>🔒</Text>
            </View>
            <Text style={styles.premiumBadge}>Premium</Text>
          </View>
        )}

        {/* Loading Overlay */}
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={colors.primary.accent} />
            <Text style={styles.loadingText}>Подготовка аффирмации...</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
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
  moodButtonLocked: {
    opacity: 0.5,
    backgroundColor: colors.neutral.lightGray,
  },
  moodButtonDisabled: {
    opacity: 0.6,
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 6,
  },
  moodEmojiLocked: {
    opacity: 0.4,
  },
  moodLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  moodLabelSelected: {
    color: colors.primary.accent,
  },
  moodLabelLocked: {
    color: colors.text.tertiary,
  },
  moodButtonLockOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(245, 245, 245, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moodButtonLockIcon: {
    fontSize: 12,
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
  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(245, 245, 245, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.ui.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  lockIconText: {
    fontSize: 28,
  },
  premiumBadge: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary.accent,
    letterSpacing: -0.3,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(245, 245, 245, 0.98)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginTop: 12,
  },
});

