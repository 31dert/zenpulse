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
}

export default function MeditationCard({ title, duration, image }: MeditationCardProps) {
  return (
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.8}
    >
      {/* Card Image */}
      <View style={styles.imageContainer}>
        <Image
          source={image}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.imageOverlay} />
      </View>

      {/* Card Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <View style={styles.durationContainer}>
          <Text style={styles.durationIcon}>⏱</Text>
          <Text style={styles.duration}>{duration}</Text>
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
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(106, 27, 154, 0.15)',
  },
  content: {
    padding: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
    lineHeight: 20,
    letterSpacing: -0.3,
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
});

