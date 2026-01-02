import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar,
  ActivityIndicator,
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
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const handleTryFree = () => {
    // Start purchase simulation
    setIsProcessing(true);
    
    // Simulate network delay for purchase processing
    setTimeout(() => {
      // Show success message
      setPurchaseSuccess(true);
      setIsProcessing(false);
      
      // Activate premium
      activatePremium();
      
      // Navigate after showing success
      setTimeout(() => {
        navigation.replace('MeditationHome');
      }, 1500);
    }, 2000);
  };

  const handleClose = () => {
    // Navigate to meditation home with limited access
    navigation.navigate('MeditationHome');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Close Button */}
      {!isProcessing && !purchaseSuccess && (
        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
          activeOpacity={0.7}
        >
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      )}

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

      {/* Purchase Processing Fallback Component */}
      {(isProcessing || purchaseSuccess) && (
        <View style={styles.fallbackOverlay}>
          <View style={styles.fallbackContent}>
            {isProcessing && (
              <>
                <ActivityIndicator size="large" color={colors.primary.accent} />
                <Text style={styles.fallbackTitle}>Обработка покупки...</Text>
                <Text style={styles.fallbackSubtitle}>Пожалуйста, подождите</Text>
              </>
            )}
            {purchaseSuccess && (
              <>
                <View style={styles.successIcon}>
                  <Text style={styles.successIconText}>✓</Text>
                </View>
                <Text style={styles.fallbackTitle}>Успешно!</Text>
                <Text style={styles.fallbackSubtitle}>Добро пожаловать в Premium</Text>
              </>
            )}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.ui.background,
    paddingTop: STATUS_BAR_HEIGHT,
  },
  closeButton: {
    position: 'absolute',
    top: STATUS_BAR_HEIGHT + 16,
    right: 24,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.ui.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  closeButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text.secondary,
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
  fallbackOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(245, 245, 245, 0.98)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  fallbackContent: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  fallbackTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text.primary,
    marginTop: 24,
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  fallbackSubtitle: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.secondary.teal,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.secondary.teal,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  successIconText: {
    fontSize: 48,
    color: colors.text.inverse,
    fontWeight: '700',
  },
});
