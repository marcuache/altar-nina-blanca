import {
  CandleColorInfo,
  DailyPhrase,
  FortuneReading,
  RemoteContentPayload,
} from '../types/content';
import { PrayerItem, SymbolInfo } from './prayersAndSymbols';
import { SEED_WALLPAPERS } from './seedContent';

export const EN_CANDLE_COLORS: CandleColorInfo[] = [
  {
    id: 'blanca',
    name: 'White Candle',
    meaning: 'Purity, inner peace, and home protection',
    purpose: 'Give thanks, clear heavy energy, and ask for family harmony.',
    prayer:
      'White Lady, illuminate my home with your mantle of peace. Keep envy away and leave only serenity and blessing on our path.',
    waxColor: '#F5F2EB',
    glowColor: '#FFF3C4',
  },
  {
    id: 'dorada',
    name: 'Gold Candle',
    meaning: 'Abundance, work, business, and prosperity',
    purpose: 'Ideal for opening financial paths and attracting good opportunities.',
    prayer:
      'Most Holy Death of golden light, open the doors of honest work and multiply the bread on my table.',
    waxColor: '#D4AF37',
    glowColor: '#FFE082',
  },
  {
    id: 'roja',
    name: 'Red Candle',
    meaning: 'Love, passion, reconciliation, and willpower',
    purpose: 'Strengthens emotional bonds, attracts sincere love and unity.',
    prayer:
      'Lady of the red mantle, harmonize my heart, clear away resentment, and let true affection reign in my life.',
    waxColor: '#B71C1C',
    glowColor: '#FF8A80',
  },
  {
    id: 'negra',
    name: 'Black Candle',
    meaning: 'Total protection, cutting envy, and spiritual defense',
    purpose: 'Use when you feel heaviness, gossip, or unfair obstacles.',
    prayer:
      'Powerful Black Lady, with your scales and scythe cut away all ill intent, clear my path, and shelter me under your shadow.',
    waxColor: '#1E1E24',
    glowColor: '#B388FF',
  },
  {
    id: 'morada',
    name: 'Purple Candle',
    meaning: 'Health, transmutation, and relief in hard times',
    purpose: 'To ask for physical strength, calm during illness, and positive change.',
    prayer:
      'Compassionate Mother in purple robes, turn worry into relief, strengthen my body, and grant me clarity in this trial.',
    waxColor: '#6A1B9A',
    glowColor: '#EA80FC',
  },
  {
    id: 'verde',
    name: 'Green Candle',
    meaning: 'Justice, legal matters, and hope',
    purpose: 'Accompanies legal processes, pending paperwork, or fair decisions.',
    prayer:
      'Keeper of the just scales, tip the truth in favor of what is right and unlock the paths that seem closed today.',
    waxColor: '#1B5E20',
    glowColor: '#B9F6CA',
  },
  {
    id: 'azul',
    name: 'Blue Candle',
    meaning: 'Wisdom, study, focus, and mental clarity',
    purpose: 'Great before exams, interviews, or important decisions.',
    prayer:
      'Wise guide, clear doubts from my mind, give me composure to choose well, and wisdom to learn each day.',
    waxColor: '#0D47A1',
    glowColor: '#82B1FF',
  },
];

export const EN_PHRASES: DailyPhrase[] = [
  {
    id: 'p-1',
    title: 'Steady path and calm heart',
    phrase:
      'Whoever walks with faith and acts with integrity fears no storm; the White Lady always balances the scales in time.',
    prayer:
      'Thank you, Santa Muerte, for one more day of life. Guide my steps, protect my loved ones, and give me strength to overcome every test.',
    reflection: 'Act calmly before responding today; serenity is your strongest shield.',
  },
  {
    id: 'p-2',
    title: 'Doors that open',
    phrase:
      'No door stays closed for long when consistency and gratitude walk hand in hand.',
    prayer:
      'White Lady, bless my work and my hands. Clear obstacles from my road and let me see the opportunities arriving today.',
    reflection: 'Be grateful for what you already have before asking for what comes next.',
  },
  {
    id: 'p-3',
    title: 'The scales of justice',
    phrase:
      'Everything you give returns multiplied. Sow respect, truth, and support, and you will harvest peace.',
    prayer:
      'Lady of the scales, help me be fair in my words and choices. Keep me away from pointless arguments.',
    reflection: 'Avoid carrying other people’s problems today; focus on what you can solve.',
  },
  {
    id: 'p-4',
    title: 'Light in the dark',
    phrase:
      'Even in the darkest night, a single flame is enough to reveal the next step.',
    prayer:
      'Most Holy Death, walk with those facing anguish or need today. Cover my home with your protective mantle.',
    reflection: 'Take two minutes of silence today to organize your thoughts.',
  },
  {
    id: 'p-5',
    title: 'Cutting past burdens',
    phrase:
      'The scythe does not only protect: it also cuts away what has finished its cycle to make room for the new.',
    prayer:
      'White Lady, help me release grudges, fears, and yesterday’s sorrows. Today I begin light and confident.',
    reflection: 'Let go of one worry that is outside your control.',
  },
  {
    id: 'p-6',
    title: 'Wisdom of the owl',
    phrase:
      'Listen more than you speak; whoever observes in silence discovers the truth before others do.',
    prayer:
      'Protective Mother, give me clear eyes to recognize good intentions and prudence to guard my plans.',
    reflection: 'Keep your plans private until they are already in motion.',
  },
  {
    id: 'p-7',
    title: 'Perfect timing',
    phrase:
      'The hourglass reminds us that every stage has its hour. Do not despair if the seed is still beneath the soil.',
    prayer:
      'Santa Muerte, teach me patience and steadiness. While I wait for answers, keep my spirit firm.',
    reflection: 'Take one small concrete step today toward a goal you have postponed.',
  },
];

export const EN_READINGS: FortuneReading[] = [
  {
    id: 'r-1',
    symbol: '⚖️',
    title: 'The Balanced Scales',
    message:
      'A pending matter involving money or a work agreement begins to tip in your favor.',
    advice: 'Review every detail calmly and do not sign or promise anything on impulse.',
    luckyNumbers: '07 · 14 · 33',
    recommendedCandle: 'dorada',
  },
  {
    id: 'r-2',
    symbol: '🦉',
    title: 'The Watchful Owl',
    message:
      'Someone close may offer valuable advice, yet it is wise to be selective about whom you trust with your plans.',
    advice: 'Keep your goals private this week and judge by actions rather than words.',
    luckyNumbers: '03 · 19 · 42',
    recommendedCandle: 'azul',
  },
  {
    id: 'r-3',
    symbol: '🕯️',
    title: 'The Steady Flame',
    message:
      'Your energy settles after tense days. Good news brings peace back into your home.',
    advice: 'Give thanks quietly today and dedicate time to family or tidying your space.',
    luckyNumbers: '01 · 11 · 28',
    recommendedCandle: 'blanca',
  },
  {
    id: 'r-4',
    symbol: '⏳',
    title: 'The Hourglass',
    message:
      'What seemed stuck will soon start moving. Now is not the time to quit, but to adjust your pace.',
    advice: 'Be patient with paperwork or a reply; it will arrive at the right moment.',
    luckyNumbers: '09 · 21 · 54',
    recommendedCandle: 'verde',
  },
  {
    id: 'r-5',
    symbol: '🌹',
    title: 'The Crimson Mantle',
    message:
      'Paths open to heal emotional misunderstandings or strengthen closeness with someone special.',
    advice: 'Speak from the heart and set pride aside.',
    luckyNumbers: '06 · 15 · 27',
    recommendedCandle: 'roja',
  },
  {
    id: 'r-6',
    symbol: '🌑',
    title: 'Shield of Shadow',
    message:
      'Heavy energy or envy around you begins to clear. You will feel lighter moving forward.',
    advice: 'Do not engage in gossip or arguments; your peace is worth more than being right.',
    luckyNumbers: '04 · 13 · 40',
    recommendedCandle: 'negra',
  },
];

export const EN_PRAYERS: PrayerItem[] = [
  {
    id: 'pr-1',
    category: 'Protección',
    title: 'Mantle of Protection on the Road',
    recommendedCandle: 'White or Black Candle',
    text: 'Most Holy Death, cover my departure and my return with your sacred mantle. Keep envy, danger, accidents, and ill intent far from my path.',
  },
  {
    id: 'pr-2',
    category: 'Protección',
    title: 'Cleansing of Home and Family',
    recommendedCandle: 'White Candle',
    text: 'White Lady, enter this home and fill it with harmony. Cut away every argument or heavy energy with your scythe, leaving only peace.',
  },
  {
    id: 'pr-4',
    category: 'Dinero y Trabajo',
    title: 'Opening Roads and Livelihood',
    recommendedCandle: 'Gold Candle',
    text: 'Lady of golden light, bless my hands, my craft, and my projects. Open the doors of honest work and let bread never be missing from my table.',
  },
  {
    id: 'pr-7',
    category: 'Salud',
    title: 'Physical Strength and Calm Spirit',
    recommendedCandle: 'Purple Candle',
    text: 'Compassionate Mother, place your calm hand upon those facing illness or fatigue. Transform pain into relief and strengthen the body.',
  },
  {
    id: 'pr-10',
    category: 'Amor',
    title: 'Harmony and True Affection',
    recommendedCandle: 'Red Candle',
    text: 'Lady of the red mantle, heal wounds of pride and strengthen respect in my relationship. Clear resentment and let sincere love grow.',
  },
  {
    id: 'pr-13',
    category: 'Casos Difíciles',
    title: 'Prayer for Legal Matters and Justice',
    recommendedCandle: 'Green or Black Candle',
    text: 'Most Holy Death, you who see hidden truth without favoritism, tip the scales toward what is just in this difficult matter.',
  },
  {
    id: 'pr-16',
    category: 'Agradecimiento',
    title: 'Gratitude for Favors Received',
    recommendedCandle: 'White Candle',
    text: 'Thank you, White Lady, for hearing me when I needed it most, for watching over my loved ones, and for opening my path in silence.',
  },
];

export const EN_SYMBOLS: SymbolInfo[] = [
  {
    id: 'sym-1',
    emoji: '⚖️',
    name: 'The Scales',
    meaning:
      'Represents justice, fairness, and balance. Reminds us that truth prevails and every action carries a just consequence.',
    altarTip: 'Ask clearly and act with integrity when seeking balance.',
  },
  {
    id: 'sym-2',
    emoji: '🌙',
    name: 'The Scythe',
    meaning:
      'Symbolizes cutting away harm, envy, obstacles, or cycles that have ended, as well as harvesting honest effort.',
    altarTip: 'Visualize heavy burdens being cut away when lighting a candle.',
  },
  {
    id: 'sym-3',
    emoji: '🦉',
    name: 'The Owl',
    meaning:
      'Stands for wisdom, intuition, and seeing clearly in the dark when others miss true intentions.',
    altarTip: 'Call on this wisdom before making major decisions or agreements.',
  },
  {
    id: 'sym-4',
    emoji: '🌍',
    name: 'The World',
    meaning:
      'Signifies that her presence reaches every corner without regard to borders or background.',
    altarTip: 'Remember to pray for loved ones who are far from home.',
  },
  {
    id: 'sym-5',
    emoji: '⏳',
    name: 'The Hourglass',
    meaning:
      'Marks the value of time, patience, and constant transformation. Everything arrives in its exact hour.',
    altarTip: 'Give thanks daily and do not lose heart if a process takes time.',
  },
  {
    id: 'sym-6',
    emoji: '🕯️',
    name: 'Altar Offerings',
    meaning:
      'Traditionally includes a glass of clean water (to absorb heavy energy), white or red flowers, a candle, and a token of gratitude.',
    altarTip: 'Refresh the water often and keep your altar clean.',
  },
];

export const EN_PAYLOAD: RemoteContentPayload = {
  version: 2,
  updatedAt: '2026-11-25T00:00:00Z',
  phrases: EN_PHRASES,
  readings: EN_READINGS,
  wallpapers: SEED_WALLPAPERS,
};
