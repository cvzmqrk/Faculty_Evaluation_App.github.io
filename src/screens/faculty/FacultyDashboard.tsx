// ============================================================
//  FPES — Faculty Dashboard
// ============================================================
import React from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, Image, TouchableOpacity, Dimensions,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOW } from '../../constants/theme';
import { EVALUATION_CATEGORIES } from '../../constants/theme';

const { width } = Dimensions.get('window');

function ScoreBar({ label, score, max = 5 }: { label: string; score: number; max?: number }) {
  const pct = (score / max) * 100;
  const color = score >= 4 ? COLORS.success : score >= 3 ? COLORS.warning : COLORS.danger;
  return (
    <View style={styles.scoreBarWrap}>
      <View style={styles.scoreBarHeader}>
        <Text style={styles.scoreBarLabel}>{label}</Text>
        <Text style={[styles.scoreBarValue, { color }]}>{score.toFixed(2)}</Text>
      </View>
      <View style={styles.scoreTrack}>
        <View style={[styles.scoreFill, { width: `${pct}%` as any, backgroundColor: color }]} />
      </View>
    </View>
  );
}

export default function FacultyDashboard() {
  const { user, logout } = useAuth();

  const overallAvg = 4.12;
  const categoryScores = [
    { id: 'teaching',      label: 'Teaching Effectiveness',  score: 4.35 },
    { id: 'research',      label: 'Research Productivity',    score: 3.80 },
    { id: 'community',     label: 'Community Service',        score: 4.10 },
    { id: 'growth',        label: 'Professional Growth',      score: 4.20 },
    { id: 'communication', label: 'Communication Skills',     score: 4.50 },
    { id: 'classroom',     label: 'Classroom Management',     score: 3.78 },
  ];

  const feedback = [
    { from: 'Student Evaluator', comment: 'Very engaging and knowledgeable instructor. Always prepared.', rating: 5 },
    { from: 'Peer Evaluator',    comment: 'Demonstrates exemplary classroom management skills.',           rating: 4 },
    { from: 'Student Evaluator', comment: 'Explains concepts clearly and encourages participation.',       rating: 4 },
  ];

  const ratingLabel = overallAvg >= 4.5 ? 'Outstanding' : overallAvg >= 4 ? 'Very Satisfactory' : overallAvg >= 3 ? 'Satisfactory' : 'Needs Improvement';
  const ratingColor = overallAvg >= 4.5 ? COLORS.success : overallAvg >= 4 ? COLORS.facultyColor : overallAvg >= 3 ? COLORS.warning : COLORS.danger;

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={require('../../../assets/logo_school.png')} style={styles.headerLogo} />
            <View>
              <Text style={styles.headerGreeting}>
                {user?.first_name} {user?.last_name}
              </Text>
              <Text style={styles.headerSub}>{user?.position || 'Faculty Member'}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* Overall score hero card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Overall Performance Score</Text>
          <Text style={styles.heroScore}>{overallAvg.toFixed(2)}</Text>
          <Text style={styles.heroMax}>out of 5.00</Text>
          <View style={[styles.ratingBadge, { backgroundColor: ratingColor }]}>
            <Text style={styles.ratingBadgeText}>{ratingLabel}</Text>
          </View>
          <Text style={styles.heroSemester}>2nd Semester · AY 2024–2025</Text>
        </View>

        {/* Category breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance Breakdown</Text>
          <View style={styles.card}>
            {categoryScores.map((c) => (
              <ScoreBar key={c.id} label={c.label} score={c.score} />
            ))}
          </View>
        </View>

        {/* Evaluation summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Evaluation Summary</Text>
          <View style={styles.summaryRow}>
            {[
              { label: 'Student\nEvaluations', value: 48, color: COLORS.studentColor },
              { label: 'Peer\nEvaluations',    value: 5,  color: COLORS.peerColor },
              { label: 'Total\nResponses',      value: 53, color: COLORS.facultyColor },
            ].map((s) => (
              <View key={s.label} style={[styles.summaryCard, { borderTopColor: s.color }]}>
                <Text style={[styles.summaryValue, { color: s.color }]}>{s.value}</Text>
                <Text style={styles.summaryLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Feedback */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Feedback</Text>
          {feedback.map((fb, i) => (
            <View key={i} style={styles.feedbackCard}>
              <View style={styles.feedbackHeader}>
                <Text style={styles.feedbackFrom}>{fb.from}</Text>
                <Text style={styles.feedbackRating}>{'⭐'.repeat(fb.rating)}</Text>
              </View>
              <Text style={styles.feedbackComment}>{fb.comment}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:           { flex: 1, backgroundColor: COLORS.background },
  header:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.facultyColor, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  headerLeft:     { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  headerLogo:     { width: 38, height: 38, borderRadius: 19 },
  headerGreeting: { color: COLORS.white, fontSize: FONTS.sizes.md, fontWeight: '700' },
  headerSub:      { color: 'rgba(255,255,255,0.7)', fontSize: FONTS.sizes.xs },
  logoutBtn:      { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.full },
  logoutText:     { color: COLORS.white, fontSize: FONTS.sizes.sm, fontWeight: '600' },
  heroCard: {
    margin: SPACING.lg, backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl, padding: SPACING.xl,
    alignItems: 'center', ...SHADOW.md,
  },
  heroTitle:   { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, fontWeight: '600', marginBottom: 8 },
  heroScore:   { fontSize: 64, fontWeight: '900', color: COLORS.facultyColor, lineHeight: 72 },
  heroMax:     { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginBottom: 12 },
  ratingBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: RADIUS.full, marginBottom: 8 },
  ratingBadgeText: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.sm },
  heroSemester:    { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  section:      { paddingHorizontal: SPACING.lg, marginTop: SPACING.sm },
  sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  card:         { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, ...SHADOW.sm },
  scoreBarWrap: { marginBottom: SPACING.md },
  scoreBarHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  scoreBarLabel:  { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, fontWeight: '600' },
  scoreBarValue:  { fontSize: FONTS.sizes.sm, fontWeight: '800' },
  scoreTrack:     { height: 10, backgroundColor: COLORS.borderLight, borderRadius: 5, overflow: 'hidden' },
  scoreFill:      { height: '100%', borderRadius: 5 },
  summaryRow:  { flexDirection: 'row', gap: SPACING.sm },
  summaryCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: SPACING.md, alignItems: 'center', borderTopWidth: 4, ...SHADOW.sm,
  },
  summaryValue: { fontSize: FONTS.sizes.xxl, fontWeight: '800' },
  summaryLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center', marginTop: 4, lineHeight: 16 },
  feedbackCard:   { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.sm, ...SHADOW.sm },
  feedbackHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  feedbackFrom:   { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.textSecondary },
  feedbackRating: { fontSize: 13 },
  feedbackComment:{ fontSize: FONTS.sizes.sm, color: COLORS.textPrimary, lineHeight: 20 },
});
