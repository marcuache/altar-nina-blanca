import { isEn } from './index';

export const T = {
  tabs: {
    altar: isEn ? 'Altar' : 'Altar',
    candle: isEn ? 'Candle' : 'Veladora',
    prayers: isEn ? 'Prayers' : 'Oraciones',
    luck: isEn ? 'Luck' : 'Suerte',
    wallpapers: isEn ? 'Wallpapers' : 'Fondos',
  },
  home: {
    kicker: isEn ? 'DAILY SANCTUARY' : 'SANTUARIO DIARIO',
    title: isEn ? 'Altar of the White Lady' : 'Altar de la Niña Blanca',
    noAds: isEn ? 'Ad-Free' : 'Sin anuncios',
    pro: isEn ? 'Altar Pro' : 'Altar Pro',
    bannerCaption: isEn
      ? 'Your daily space for faith, calm, and protection'
      : 'Tu espacio diario de fe, calma y protección',
    dailyPhraseTag: isEn ? 'DAILY QUOTE' : 'FRASE DEL DÍA',
    prayerForToday: isEn ? 'PRAYER FOR TODAY' : 'ORACIÓN PARA HOY',
    sharePrayer: isEn ? 'Share prayer' : 'Compartir oración',
    noCandle: isEn
      ? 'No candle is lit on your altar'
      : 'Tu altar no tiene veladora encendida',
    tapCandle: isEn
      ? 'Tap to choose a color and light it for 24 hours'
      : 'Toca para elegir un color y encender por 24 horas',
    litRemaining: (time: string) =>
      isEn ? `Lit · ${time} left` : `Encendida · Restan ${time}`,
    dailyLuckTitle: isEn ? 'Daily Luck Reading' : 'Lectura de Suerte del Día',
    luckyNumbersPrefix: isEn ? 'Today’s numbers: ' : 'Números de hoy: ',
    discoverLuck: isEn
      ? 'Discover your sign, advice, and lucky numbers for today'
      : 'Descubre tu señal, consejo y números para hoy',
    reminderTitle: isEn
      ? 'Daily reminder (8:30 AM)'
      : 'Recordatorio diario (8:30 AM)',
    reminderSub: isEn
      ? 'Get notified with your daily quote and when your 24h candle is about to end.'
      : 'Recibe aviso de tu frase del día y cuando tu veladora esté por consumirse.',
    permTitle: isEn ? 'Permission required' : 'Permiso requerido',
    permBody: isEn
      ? 'Enable notifications to receive your daily quote at 8:30 AM.'
      : 'Activa las notificaciones para recibir tu frase diaria a las 8:30 AM.',
  },
  candle: {
    kicker: isEn ? '24-HOUR DEVOTION' : 'DEVOCIÓN DE 24 HORAS',
    title: isEn ? 'Virtual Candle' : 'Veladora Virtual',
    chooseColor: isEn
      ? 'CHOOSE YOUR CANDLE COLOR'
      : 'ELIGE EL COLOR DE TU VELADORA',
    purpose: isEn ? 'Purpose' : 'Propósito',
    suggestedPrayer: isEn ? 'Suggested prayer' : 'Oración sugerida',
    placeholder: isEn
      ? 'Write your petition or gratitude (optional)...'
      : 'Escribe tu petición o agradecimiento (opcional)...',
    activePetition: isEn ? 'YOUR ACTIVE PETITION' : 'TU PETICIÓN ACTIVA',
    lightBtn: isEn ? 'Light for 24 hours' : 'Encender por 24 horas',
    extinguishBtn: isEn
      ? 'Extinguish and change candle'
      : 'Apagar y cambiar veladora',
    remainingSuffix: isEn ? 'remaining' : 'restantes',
    widgetTitle: isEn
      ? 'Home Screen Widget'
      : 'Widget para tu pantalla de inicio',
    widgetSub: isEn
      ? 'See your lit candle and remaining time right on your home screen.'
      : 'Mira tu veladora encendida y cuánto tiempo le queda sin abrir la app.',
    widgetBtn: isEn ? 'Add widget to home screen' : 'Agregar widget a mi inicio',
    widgetAlertTitle: isEn
      ? 'How to add the Android Widget'
      : 'Cómo agregar el Widget en Android',
    widgetAlertBody: isEn
      ? '1. Long-press an empty space on your Android home screen.\n2. Tap "Widgets".\n3. Find "Altar de la Niña Blanca" and drag "Veladora — Niña Blanca" onto your screen.'
      : '1. Ve a la pantalla de inicio de tu celular y mantén presionado un espacio vacío.\n2. Toca en "Widgets".\n3. Busca "Altar de la Niña Blanca" y arrastra "Veladora — Niña Blanca" a tu pantalla.',
  },
  luck: {
    kicker: isEn ? 'DAILY ORACLE' : 'ORÁCULO DIARIO',
    title: isEn ? 'Luck Reading' : 'Lectura de Suerte',
    subtitle: isEn
      ? 'Take a breath, focus on your question, and reveal today’s sign.'
      : 'Tómate un respiro, piensa en tu pregunta y descubre la señal que te acompaña hoy.',
    readyTitle: isEn ? 'Your card for today is ready' : 'Tu carta de hoy está lista',
    readySub: isEn
      ? 'Includes today’s message, practical advice, lucky numbers, and recommended candle.'
      : 'Incluye mensaje del día, consejo práctico, números de la suerte y veladora recomendada.',
    consulting: isEn ? 'Consulting...' : 'Consultando...',
    revealBtn: isEn ? 'Reveal my luck for today' : 'Revelar mi suerte de hoy',
    adviceLabel: isEn ? 'ADVICE FOR TODAY' : 'CONSEJO PARA HOY',
    numbersLabel: isEn ? 'LUCKY NUMBERS' : 'NÚMEROS DE SUERTE',
    candleLabel: isEn ? 'SUGGESTED CANDLE' : 'VELADORA SUGERIDA',
    anotherFree: isEn ? 'Draw another reading' : 'Sacar otra lectura',
    anotherAd: isEn
      ? 'Another reading (Watch short ad)'
      : 'Otra lectura (Anuncio recompensado)',
    counter: (n: number) =>
      isEn ? `Readings today: ${n}` : `Lecturas realizadas hoy: ${n}`,
    adIncompleteTitle: isEn ? 'Ad incomplete' : 'Anuncio incompleto',
    adIncompleteBody: isEn
      ? 'Watch the full video to unlock another reading.'
      : 'Mira el video completo para desbloquear una nueva lectura.',
    adUnavailableTitle: isEn ? 'New luck reading' : 'Nueva lectura de suerte',
    adUnavailableBody: isEn
      ? 'Ad is not ready yet. You can try again in a moment or remove ads forever.'
      : 'El anuncio aún no está disponible. Puedes intentarlo en un momento o quitar anuncios de por vida.',
  },
  prayers: {
    kicker: isEn ? 'SPIRITUAL GUIDE' : 'GUÍA ESPIRITUAL',
    title: isEn ? 'Prayers & Altar' : 'Oraciones y Altar',
    tabPrayers: isEn ? 'Prayers' : 'Oraciones',
    tabSymbols: isEn ? 'Symbols & Offerings' : 'Simbología y Ofrendas',
  },
  wallpapers: {
    kicker: isEn ? 'DEVOTIONAL GALLERY' : 'GALERÍA DEVOCIONAL',
    title: isEn ? 'Wallpapers' : 'Fondos de Pantalla',
    all: isEn ? 'All' : 'Todos',
    saveAdFree: isEn ? 'Save to gallery' : 'Guardar en galería',
    saveAd: isEn ? 'Save to gallery (Ad)' : 'Guardar en galería (Anuncio)',
    saving: isEn ? 'Saving...' : 'Guardando...',
    share: isEn ? 'Share image' : 'Compartir imagen',
    close: isEn ? 'Close' : 'Cerrar',
    savedTitle: isEn ? 'Saved to gallery!' : '¡Guardado en tu galería!',
    savedBody: (name: string) =>
      isEn
        ? `"${name}" is now in your gallery.`
        : `"${name}" ya está en tu galería para usarlo como fondo de pantalla.`,
  },
  paywall: {
    title: isEn ? 'Ad-Free Altar' : 'Altar Sin Anuncios',
    subtitle: isEn
      ? 'One-time lifetime payment. Your support goes directly toward improving the app, adding new HD wallpapers, and keeping the altar running.'
      : 'Pago único de por vida. Tu aporte se destina directamente a mejorar la aplicación, sumar nuevos fondos HD y mantener el altar activo.',
    b1: isEn
      ? 'Zero ads anywhere in the app forever'
      : 'Cero anuncios en toda la aplicación para siempre',
    b2: isEn
      ? 'Unlimited daily luck readings'
      : 'Lecturas de suerte ilimitadas cada día',
    b3: isEn
      ? 'Direct download of all HD wallpapers'
      : 'Descarga directa de todos los fondos HD',
    b4: isEn
      ? 'Supports continuous updates and new features'
      : 'Apoyas mejoras continuas y nuevas funciones de la app',
    processing: isEn ? 'Processing...' : 'Procesando...',
    buyBtn: isEn
      ? 'Remove ads forever · $2.99 USD'
      : 'Quitar anuncios de por vida · $2.99 USD',
    restore: isEn ? 'Restore previous purchase' : 'Restaurar compra anterior',
  },
  banner: {
    adTag: isEn ? 'AD' : 'ANUNCIO',
    fallbackText: isEn
      ? 'Support the Altar · Remove ads'
      : 'Apoya el Altar · Sin anuncios',
    removeBtn: isEn ? 'Remove $2.99' : 'Quitar $2.99',
  },
};
