// ============================================================
//  FPES — Theme Constants
//  Escuela de Nuestra Señora de La Salette
// ============================================================

export const COLORS = {
  // ── Brand ─────────────────────────────────────────────────
  primary:        '#C41E3A',   // La Salette crimson red
  primaryDark:    '#8B0000',
  primaryLight:   '#E8384F',
  primaryFaded:   '#FDECEA',

  // ── Semantic ──────────────────────────────────────────────
  success:        '#2E7D32',
  successLight:   '#E8F5E9',
  warning:        '#F57F17',
  warningLight:   '#FFF8E1',
  info:           '#1565C0',
  infoLight:      '#E3F2FD',
  danger:         '#C62828',
  dangerLight:    '#FFEBEE',

  // ── Neutrals ──────────────────────────────────────────────
  white:          '#FFFFFF',
  black:          '#000000',
  background:     '#F8F9FA',
  surface:        '#FFFFFF',
  surfaceAlt:     '#F1F3F5',
  border:         '#E0E0E0',
  borderLight:    '#F0F0F0',

  // ── Text ──────────────────────────────────────────────────
  textPrimary:    '#1A1A2E',
  textSecondary:  '#5C6370',
  textMuted:      '#9E9E9E',
  textOnPrimary:  '#FFFFFF',

  // ── Role accent colors ────────────────────────────────────
  adminColor:     '#C41E3A',
  facultyColor:   '#1565C0',
  studentColor:   '#2E7D32',
  peerColor:      '#6A1B9A',

  // ── Chart colors ──────────────────────────────────────────
  chart: ['#C41E3A','#1565C0','#2E7D32','#F57F17','#6A1B9A','#00838F'],
};

export const FONTS = {
  regular:   'System',
  medium:    'System',
  bold:      'System',
  sizes: {
    xs:   11,
    sm:   13,
    md:   15,
    lg:   17,
    xl:   20,
    xxl:  24,
    hero: 30,
  },
};

export const SPACING = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   24,
  xxl:  32,
  xxxl: 48,
};

export const RADIUS = {
  sm:   6,
  md:   10,
  lg:   16,
  xl:   24,
  full: 999,
};

export const SHADOW = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const EVALUATION_CATEGORIES = [
  { id: 'teaching',      label: 'Teaching Effectiveness',  icon: 'school' },
  { id: 'research',      label: 'Research Productivity',    icon: 'science' },
  { id: 'community',     label: 'Community Service',        icon: 'people' },
  { id: 'growth',        label: 'Professional Growth',      icon: 'trending-up' },
  { id: 'communication', label: 'Communication Skills',     icon: 'chat' },
  { id: 'classroom',     label: 'Classroom Management',     icon: 'class' },
];

export const LIKERT_SCALE = [
  { value: 1, label: 'Strongly Disagree', color: '#C62828' },
  { value: 2, label: 'Disagree',          color: '#EF6C00' },
  { value: 3, label: 'Neutral',           color: '#F9A825' },
  { value: 4, label: 'Agree',             color: '#2E7D32' },
  { value: 5, label: 'Strongly Agree',    color: '#1B5E20' },
];
