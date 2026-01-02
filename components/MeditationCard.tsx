import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ImageSourcePropType,
} from 'react-native';
import colors from '../constants/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; // 24px side padding + 12px gap between cards

interface MeditationCardProps {
  title: string;
  duration: string;
  image: ImageSourcePropType;
  locked?: boolean;
  onPress?: () => void;
}

export default function MeditationCard({ title, duration, image, locked = false, onPress }: MeditationCardProps) {
  return (
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >
      {/* Card Image */}
      <View style={styles.imageContainer}>
        <Image
          source={image}
          style={[styles.image, locked && styles.imageBlurred]}
          resizeMode="cover"
        />
        <View style={styles.imageOverlay} />
        
        {/* Locked Overlay on Image */}
        {locked && (
          <View style={styles.lockedImageOverlay}>
            <View style={styles.lockIconSmall}>
              <Text style={styles.lockIconTextSmall}>🔒</Text>
            </View>
          </View>
        )}
      </View>

      {/* Card Content */}
      <View style={[styles.content, locked && styles.contentLocked]}>
        <Text style={[styles.title, locked && styles.textLocked]} numberOfLines={2}>
          {title}
        </Text>
        <View style={styles.durationContainer}>
          <Text style={[styles.durationIcon, locked && styles.textLocked]}>⏱</Text>
          <Text style={[styles.duration, locked && styles.durationLocked]}>{duration}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: colors.ui.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    width: '100%',
    height: CARD_WIDTH * 0.85, // Slightly shorter than square
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageBlurred: {
    opacity: 0.4,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(106, 27, 154, 0.15)',
  },
  lockedImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(245, 245, 245, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIconSmall: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.ui.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIconTextSmall: {
    fontSize: 20,
  },
  content: {
    padding: 14,
  },
  contentLocked: {
    opacity: 0.6,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
    lineHeight: 20,
    letterSpacing: -0.3,
  },
  textLocked: {
    color: colors.text.tertiary,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  durationIcon: {
    fontSize: 14,
  },
  duration: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary.accent,
  },
  durationLocked: {
    color: colors.text.tertiary,
  },
});

