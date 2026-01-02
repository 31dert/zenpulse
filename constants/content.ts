/**
 * Russian language content for meditation app
 */

export const content = {
  moodBanner: {
    title: 'AI настроение дня',
    description: 'Получите аффирмацию на основе вашего настроения',
    moods: {
      low: '😔',
      medium: '😊', 
      high: '😄',
    },
    moodLabels: {
      low: 'Грустно',
      medium: 'Хорошо',
      high: 'Отлично',
    },
  },
  
  meditationSessions: [
    {
      id: 1,
      title: 'Утренняя медитация',
      duration: '10 мин',
      image: require('../assets/session-1.png'),
    },
    {
      id: 2,
      title: 'Снятие стресса',
      duration: '15 мин',
      image: require('../assets/session-2.png'),
    },
    {
      id: 3,
      title: 'Глубокое дыхание',
      duration: '8 мин',
      image: require('../assets/session-3.png'),
    },
    {
      id: 4,
      title: 'Вечернее спокойствие',
      duration: '12 мин',
      image: require('../assets/session-4.png'),
    },
    {
      id: 5,
      title: 'Осознанность',
      duration: '20 мин',
      image: require('../assets/session-5.png'),
    },
  ],
  
  placeholder: {
    title: 'Скоро',
    subtitle: 'Новые сессии появятся в ближайшее время',
    icon: '🔮',
  },
};

export default content;

