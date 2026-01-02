/**
 * Paywall screen content in Russian
 */

export const paywallContent = {
  header: {
    title: 'Откройте полный доступ',
    subtitle: 'Получите неограниченный доступ ко всем медитациям',
  },

  benefits: [
    {
      id: 1,
      icon: '🧘',
      title: 'Безлимитные медитации',
      description: 'Доступ ко всем сессиям и новым программам',
    },
    {
      id: 2,
      icon: '✨',
      title: 'Персональные аффирмации',
      description: 'AI подбирает аффирмации под ваше настроение',
    },
    {
      id: 3,
      icon: '📊',
      title: 'Отслеживание прогресса',
      description: 'Статистика и достижения вашей практики',
    },
  ],

  plans: {
    monthly: {
      id: 'monthly',
      title: 'Месячная',
      price: '599 ₽',
      period: 'в месяц',
      pricePerMonth: '599 ₽/мес',
    },
    annual: {
      id: 'annual',
      title: 'Годовая',
      price: '3 990 ₽',
      period: 'в год',
      pricePerMonth: '333 ₽/мес',
      badge: 'Выгодно',
      savings: 'Экономия 3 198 ₽',
    },
  },

  cta: {
    button: 'Попробовать бесплатно',
    terms: 'Отменить можно в любой момент',
  },
};

export default paywallContent;

