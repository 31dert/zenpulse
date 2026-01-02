import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import colors from '../constants/colors';
import content from '../constants/content';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; // 24px side padding + 12px gap between cards

export default function PlaceholderCard() {
  return (
    <View style={styles.card}>
      {/* Icon Area */}
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{content.placeholder.icon}</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{content.placeholder.title}</Text>
        <Text style={styles.subtitle}>{content.placeholder.subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.ui.border,
    borderStyle: 'dashed',
    minHeight: CARD_WIDTH * 1.2,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.ui.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 32,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.text.tertiary,
    textAlign: 'center',
    lineHeight: 16,
  },
});

