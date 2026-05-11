// ============================================================
//  FPES — Evaluation Form (Likert Scale)
//  Used by both Student and Peer evaluators
// ============================================================
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  SafeAreaView, Alert, Modal, ActivityIndicator, Dimensions,
} from 'react-native';
import { COLORS, FONTS, SPACING, RADIUS, SHADOW, LIKERT_SCALE } from '../../constants/theme';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  {
    id: 'teaching', title: 'Teaching Effectiveness', icon: '📚',
    questions: [
      'The faculty uses varied teaching strategies appropriate to the subject.',
      'The faculty provides clear and understandable explanations.',
      'The faculty uses relevant examples and illustrations.',
      'The faculty encourages student participation.',
    ],
  },
  {
    id: 'research', title: 'Research Productivity', icon: '🔬',
    questions: [
      'The faculty integrates current research in teaching.',
      'The faculty demonstrates expertise in subject matter.',
    ],
  },
  {
    id: 'community', title: 'Community Service', icon: '🤝',
    questions: [
      'The faculty participates in school community activities.',
      'The faculty supports student extracurricular involvement.',
    ],
  },
  {
    id: 'growth', title: 'Professional Growth', icon: '📈',
    questions: [
      'The faculty demonstrates continuous professional development.',
      'The faculty applies new knowledge and skills in teaching.',
    ],
  },
  {
    id: 'communication', title: 'Communication Skills', icon: '💬',
    questions: [
      'The faculty communicates clearly and effectively.',
      'The faculty listens to and addresses student concerns.',
      'The faculty provides timely and constructive feedback.',
    ],
  },
  {
    id: 'classroom', title: 'Classroom Management', icon: '🏫',
    questions: [
      'The faculty maintains an orderly and conducive learning environment.',
      'The faculty starts and ends class on time.',
      'The faculty enforces class policies fairly.',
    ],
  },
];

function LikertQuestion({
  question, index, value, onChange,
}: { question: string; index: number; value: number | null; onChange: (v: number) => void }) {
  return (
    <View style={styles.questionWrap}>
      <Text style={styles.questionText}>{index + 1}. {question}</Text>
      <View style={styles.likertRow}>
        {LIKERT_SCALE.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[
              styles.likertBtn,
              value === opt.value && { backgroundColor: opt.color, borderColor: opt.color },
            ]}
            onPress={() => onChange(opt.value)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.likertNum,
              value === opt.value && { color: COLORS.white },
            ]}>
              {opt.value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.likertLabels}>
        <Text style={styles.likertLabelText}>Strongly Disagree</Text>
        <Text style={styles.likertLabelText}>Strongly Agree</Text>
      </View>
    </View>
  );
}

export default function EvaluationForm({ route }: any) {
  const facultyName = route?.params?.facultyName || 'Faculty Member';
  const [answers,     setAnswers]     = useState<Record<string, Record<number, number>>>({});
  const [comments,    setComments]    = useState<Record<string, string>>({});
  const [activeCat,   setActiveCat]   = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [submitted,   setSubmitted]   = useState(false);

  const totalQ   = CATEGORIES.reduce((s, c) => s + c.questions.length, 0);
  const answered = Object.values(answers).reduce((s, c) => s + Object.keys(c).length, 0);
  const progress = answered / totalQ;

  const setAnswer = (catId: string, qIdx: number, val: number) => {
    setAnswers((prev) => ({
      ...prev,
      [catId]: { ...(prev[catId] || {}), [qIdx]: val },
    }));
  };

  const handleSubmit = async () => {
    if (answered < totalQ) {
      Alert.alert('Incomplete Form', `Please answer all ${totalQ} questions. You have ${totalQ - answered} remaining.`);
      return;
    }
    setShowConfirm(true);
  };

  const confirmSubmit = async () => {
    setShowConfirm(false);
    setSubmitting(true);
    try {
      // TODO: replace with real API call
      await new Promise((r) => setTimeout(r, 1500));
      setSubmitted(true);
    } catch {
      Alert.alert('Error', 'Failed to submit evaluation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <SafeAreaView style={styles.root}>
        <View style={styles.successWrap}>
          <Text style={styles.successIcon}>🎉</Text>
          <Text style={styles.successTitle}>Evaluation Submitted!</Text>
          <Text style={styles.successSub}>
            Thank you for evaluating {facultyName}.{'\n'}
            Your feedback helps improve academic quality.
          </Text>
          <View style={styles.successScore}>
            <Text style={styles.successScoreLabel}>Questions Answered</Text>
            <Text style={styles.successScoreValue}>{totalQ} / {totalQ}</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const cat = CATEGORIES[activeCat];

  return (
    <SafeAreaView style={styles.root}>
      {/* ── Top bar ─────────────────────────────────────── */}
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Evaluate: {facultyName}</Text>
        <Text style={styles.topBarProgress}>{answered}/{totalQ}</Text>
      </View>

      {/* ── Progress bar ────────────────────────────────── */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
      </View>

      {/* ── Category tabs ───────────────────────────────── */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catTabsScroll} contentContainerStyle={styles.catTabs}>
        {CATEGORIES.map((c, i) => {
          const catAnswered = Object.keys(answers[c.id] || {}).length;
          const catDone     = catAnswered === c.questions.length;
          return (
            <TouchableOpacity
              key={c.id}
              style={[styles.catTab, activeCat === i && styles.catTabActive, catDone && styles.catTabDone]}
              onPress={() => setActiveCat(i)}
            >
              <Text style={styles.catTabIcon}>{c.icon}</Text>
              <Text style={[styles.catTabLabel, activeCat === i && styles.catTabLabelActive]}>
                {c.title.split(' ')[0]}
              </Text>
              {catDone && <Text style={styles.catDoneCheck}>✓</Text>}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Questions ───────────────────────────────────── */}
      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.catHeader}>
          <Text style={styles.catIcon}>{cat.icon}</Text>
          <Text style={styles.catTitle}>{cat.title}</Text>
        </View>

        {cat.questions.map((q, qi) => (
          <LikertQuestion
            key={qi} question={q} index={qi}
            value={answers[cat.id]?.[qi] ?? null}
            onChange={(v) => setAnswer(cat.id, qi, v)}
          />
        ))}

        {/* Nav buttons */}
        <View style={styles.navRow}>
          {activeCat > 0 && (
            <TouchableOpacity style={styles.navBtn} onPress={() => setActiveCat(activeCat - 1)}>
              <Text style={styles.navBtnText}>← Previous</Text>
            </TouchableOpacity>
          )}
          {activeCat < CATEGORIES.length - 1 ? (
            <TouchableOpacity style={[styles.navBtn, styles.navBtnPrimary]} onPress={() => setActiveCat(activeCat + 1)}>
              <Text style={[styles.navBtnText, { color: COLORS.white }]}>Next →</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={[styles.navBtn, styles.submitBtn]} onPress={handleSubmit}>
              {submitting
                ? <ActivityIndicator color={COLORS.white} />
                : <Text style={[styles.navBtnText, { color: COLORS.white }]}>Submit Evaluation ✓</Text>
              }
            </TouchableOpacity>
          )}
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Confirm Modal */}
      <Modal transparent visible={showConfirm} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Submit Evaluation?</Text>
            <Text style={styles.modalBody}>
              You are about to submit your evaluation for{'\n'}
              <Text style={{ fontWeight: '700' }}>{facultyName}</Text>.{'\n\n'}
              This action cannot be undone.
            </Text>
            <TouchableOpacity style={styles.modalConfirmBtn} onPress={confirmSubmit}>
              <Text style={styles.modalConfirmText}>Yes, Submit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setShowConfirm(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:         { flex: 1, backgroundColor: COLORS.background },
  topBar:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.primary, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  topBarTitle:  { color: COLORS.white, fontSize: FONTS.sizes.md, fontWeight: '700', flex: 1 },
  topBarProgress: { color: 'rgba(255,255,255,0.8)', fontSize: FONTS.sizes.sm, fontWeight: '600' },
  progressTrack: { height: 4, backgroundColor: COLORS.borderLight },
  progressFill:  { height: 4, backgroundColor: COLORS.success },
  catTabsScroll: { flexGrow: 0, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  catTabs:       { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.sm, gap: 8 },
  catTab:        { alignItems: 'center', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.md, backgroundColor: COLORS.background, minWidth: 72 },
  catTabActive:  { backgroundColor: COLORS.primaryFaded },
  catTabDone:    { backgroundColor: COLORS.successLight },
  catTabIcon:    { fontSize: 20 },
  catTabLabel:   { fontSize: 10, color: COLORS.textMuted, fontWeight: '600', marginTop: 2 },
  catTabLabelActive: { color: COLORS.primary },
  catDoneCheck:  { fontSize: 10, color: COLORS.success, fontWeight: '800' },
  body:          { flex: 1 },
  catHeader:     { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg, paddingBottom: SPACING.sm },
  catIcon:       { fontSize: 28 },
  catTitle:      { fontSize: FONTS.sizes.lg, fontWeight: '800', color: COLORS.textPrimary },
  questionWrap:  { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, marginHorizontal: SPACING.lg, marginBottom: SPACING.md, padding: SPACING.lg, ...SHADOW.sm },
  questionText:  { fontSize: FONTS.sizes.sm, color: COLORS.textPrimary, lineHeight: 20, marginBottom: SPACING.md, fontWeight: '500' },
  likertRow:     { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  likertBtn: {
    flex: 1, height: 40, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: COLORS.border, borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
  },
  likertNum:  { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textSecondary },
  likertLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  likertLabelText: { fontSize: 9, color: COLORS.textMuted },
  navRow:       { flexDirection: 'row', gap: SPACING.sm, paddingHorizontal: SPACING.lg, marginTop: SPACING.lg },
  navBtn:       { flex: 1, height: 48, borderRadius: RADIUS.md, borderWidth: 2, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  navBtnPrimary:{ backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  submitBtn:    { backgroundColor: COLORS.success, borderColor: COLORS.success },
  navBtnText:   { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.primary },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center' },
  modalCard:    { width: width - 64, backgroundColor: COLORS.white, borderRadius: RADIUS.xl, padding: SPACING.xl, alignItems: 'center', ...SHADOW.lg },
  modalTitle:   { fontSize: FONTS.sizes.xl, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.md },
  modalBody:    { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: SPACING.xl },
  modalConfirmBtn: { width: '100%', height: 48, backgroundColor: COLORS.success, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.sm },
  modalConfirmText: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.md },
  modalCancelBtn:  { width: '100%', height: 48, borderWidth: 2, borderColor: COLORS.border, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  modalCancelText: { color: COLORS.textSecondary, fontWeight: '600', fontSize: FONTS.sizes.md },
  successWrap:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xxl },
  successIcon:   { fontSize: 72, marginBottom: SPACING.lg },
  successTitle:  { fontSize: FONTS.sizes.xxl, fontWeight: '900', color: COLORS.success, marginBottom: SPACING.sm },
  successSub:    { fontSize: FONTS.sizes.md, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: SPACING.xl },
  successScore:  { backgroundColor: COLORS.successLight, borderRadius: RADIUS.lg, padding: SPACING.lg, alignItems: 'center', width: 200 },
  successScoreLabel: { fontSize: FONTS.sizes.sm, color: COLORS.success, fontWeight: '600' },
  successScoreValue: { fontSize: FONTS.sizes.xxl, fontWeight: '900', color: COLORS.success },
});
