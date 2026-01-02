import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import PremiumBenefitItem from '../components/PremiumBenefitItem';
import PlanSelector from '../components/PlanSelector';
import { usePremium } from '../context/PremiumContext';
import colors from '../constants/colors';
import paywallContent from '../constants/paywallContent';

type RootStackParamList = {
  Paywall: undefined;
  MeditationHome: undefined;
};

type PaywallScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Paywall'>;
};

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? RNStatusBar.currentHeight || 0 : 0;

export default function PaywallScreen({ navigation }: PaywallScreenProps) {
  const { activatePremium } = usePremium();

  const handleTryFree = () => {
    // Simulate successful purchase
    activatePremium();
    // Navigate to meditation home screen
    navigation.replace('MeditationHome');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{paywallContent.header.title}</Text>
          <Text style={styles.subtitle}>{paywallContent.header.subtitle}</Text>
        </View>

        {/* Benefits List */}
        <View style={styles.benefitsSection}>
          {paywallContent.benefits.map((benefit) => (
            <PremiumBenefitItem
              key={benefit.id}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </View>

        {/* Plan Selector */}
        <View style={styles.plansSection}>
          <PlanSelector plans={paywallContent.plans} />
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={handleTryFree}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaButtonText}>{paywallContent.cta.button}</Text>
          </TouchableOpacity>
          <Text style={styles.terms}>{paywallContent.cta.terms}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.ui.background,
    paddingTop: STATUS_BAR_HEIGHT,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  benefitsSection: {
    marginTop: 8,
  },
  plansSection: {
    marginTop: 8,
  },
  ctaSection: {
    alignItems: 'center',
  },
  ctaButton: {
    width: '100%',
    backgroundColor: colors.primary.accent,
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: colors.primary.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    marginBottom: 12,
  },
  ctaButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.inverse,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  terms: {
    fontSize: 13,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
});
