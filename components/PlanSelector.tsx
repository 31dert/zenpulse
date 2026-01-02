import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../constants/colors';

interface Plan {
  id: string;
  title: string;
  price: string;
  period: string;
  pricePerMonth: string;
  badge?: string;
  savings?: string;
}

interface PlanSelectorProps {
  plans: {
    monthly: Plan;
    annual: Plan;
  };
}

export default function PlanSelector({ plans }: PlanSelectorProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>('annual');

  const renderPlan = (plan: Plan, isPreferred: boolean) => {
    const isSelected = selectedPlan === plan.id;

    return (
      <TouchableOpacity
        key={plan.id}
        style={[
          styles.planCard,
          isSelected && styles.planCardSelected,
          isPreferred && styles.planCardPreferred,
        ]}
        onPress={() => setSelectedPlan(plan.id)}
        activeOpacity={0.8}
      >
        {isPreferred && plan.badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{plan.badge}</Text>
          </View>
        )}
        
        <Text style={[styles.planTitle, isSelected && styles.planTitleSelected]}>
          {plan.title}
        </Text>
        
        <Text style={[styles.planPrice, isSelected && styles.planPriceSelected]}>
          {plan.price}
        </Text>
        
        <Text style={[styles.planPeriod, isSelected && styles.planPeriodSelected]}>
          {plan.period}
        </Text>
        
        <View style={styles.divider} />
        
        <Text style={[styles.pricePerMonth, isSelected && styles.pricePerMonthSelected]}>
          {plan.pricePerMonth}
        </Text>
        
        {plan.savings && (
          <Text style={styles.savings}>{plan.savings}</Text>
        )}

        <View style={[styles.radio, isSelected && styles.radioSelected]}>
          {isSelected && <View style={styles.radioInner} />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {renderPlan(plans.monthly, false)}
      {renderPlan(plans.annual, true)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  planCard: {
    flex: 1,
    backgroundColor: colors.neutral.white,
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: colors.ui.border,
    position: 'relative',
    shadowColor: colors.ui.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  planCardSelected: {
    borderColor: colors.primary.accent,
    backgroundColor: colors.ui.overlay,
    shadowOpacity: 0.15,
    elevation: 4,
  },
  planCardPreferred: {
    borderColor: colors.primary.light,
  },
  badge: {
    position: 'absolute',
    top: -10,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  badgeText: {
    backgroundColor: colors.secondary.rose,
    color: colors.text.inverse,
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  planTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  planTitleSelected: {
    color: colors.primary.accent,
  },
  planPrice: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  planPriceSelected: {
    color: colors.primary.accent,
  },
  planPeriod: {
    fontSize: 13,
    color: colors.text.tertiary,
    textAlign: 'center',
    marginBottom: 12,
  },
  planPeriodSelected: {
    color: colors.text.secondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.ui.border,
    marginBottom: 12,
  },
  pricePerMonth: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  pricePerMonthSelected: {
    color: colors.primary.accent,
  },
  savings: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.secondary.teal,
    textAlign: 'center',
    marginTop: 4,
  },
  radio: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.ui.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: colors.primary.accent,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary.accent,
  },
});
