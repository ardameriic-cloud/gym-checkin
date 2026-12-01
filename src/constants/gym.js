export const STATUS = {
  GOING: 'going',
  MAYBE: 'maybe',
  NOT_GOING: 'not_going',
};

export const STATUS_META = {
  [STATUS.GOING]: {
    label: 'Geliyorum',
    shortLabel: 'Geliyor',
    color: '#30D158',
  },
  [STATUS.MAYBE]: {
    label: 'Belki',
    shortLabel: 'Belki',
    color: '#FF9F0A',
  },
  [STATUS.NOT_GOING]: {
    label: 'Gelmiyorum',
    shortLabel: 'Gelmiyor',
    color: '#FF453A',
  },
};

export const QUICK_TIMES = ['18:00', '19:00', '20:00', '21:00'];

export const WORKOUT_ZONES = [
  'İtiş',
  'Çekiş',
  'Bacak',
  'Göğüs',
  'Sırt',
  'Omuz',
  'Kol',
  'Kardiyo',
  'Full Body',
];

export const AVATAR_EMOJIS = ['💪', '🏋️', '🔥', '⚡', '🦾', '🏃', '🥊', '🦍', '🏆', '🧘'];

export const DEMO_FRIENDS = [
  {
    userId: 'demo-emre',
    name: 'Emre',
    emoji: '🏋️',
    status: STATUS.GOING,
    time: '18:30',
    muscles: ['Göğüs', 'İtiş'],
    note: '',
    updatedAt: Date.now() - 1000 * 60 * 45,
  },
  {
    userId: 'demo-kerem',
    name: 'Kerem',
    emoji: '🔥',
    status: STATUS.GOING,
    time: '19:00',
    muscles: ['Sırt', 'Çekiş'],
    note: '',
    updatedAt: Date.now() - 1000 * 60 * 30,
  },
  {
    userId: 'demo-selin',
    name: 'Selin',
    emoji: '⚡',
    status: STATUS.GOING,
    time: '20:00',
    muscles: ['Bacak'],
    note: '',
    updatedAt: Date.now() - 1000 * 60 * 18,
  },
  {
    userId: 'demo-berk',
    name: 'Berk',
    emoji: '🦍',
    status: STATUS.MAYBE,
    time: '',
    muscles: [],
    note: 'Toplantı 19:30’da biterse gelirim',
    updatedAt: Date.now() - 1000 * 60 * 12,
  },
  {
    userId: 'demo-can',
    name: 'Can',
    emoji: '🧘',
    status: STATUS.NOT_GOING,
    time: '',
    muscles: [],
    note: 'Bugün dinlenme günü 😴',
    updatedAt: Date.now() - 1000 * 60 * 5,
  },
];
