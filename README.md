# ZenPulse - Meditation App

### Навигация

Для оптимизированной производительности использована нативная библиотека `@react-navigation/native-stack`:

### SafeArea

**iOS:** Автоматическая обработка через `SafeAreaView`

**Android:** Динамический расчет высоты "челки":

```typescript
const STATUS_BAR_HEIGHT = Platform.OS === 'android' 
  ? RNStatusBar.currentHeight || 0 
  : 0;
```

### Демо-видео работы приложения

https://drive.google.com/file/d/1SNEZU4dxxQ605WDzBUmXFkQfE3ey_HN_/view?usp=sharing