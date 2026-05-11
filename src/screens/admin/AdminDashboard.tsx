// ============================================================
//  FPES — Admin Dashboard
// ============================================================
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  SafeAreaView, Image, Dimensions,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOW } from '../../constants/theme';

const { width } = Dimensions.get('window');
const isTablet  = width >= 768;

// ── Stat Card ────────────────────────────────────────────────
function StatCard({ label, value, sub, color, icon }: any) {
  return (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {sub ? <Text style={styles.statSub}>{sub}</Text> : null}
    </View>
  );
}

// ── Mini bar chart (pure RN) ─────────────────────────────────
function BarChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <View style={styles.chartWrap}>
      {data.map((d) => (
        <View key={d.label} style={styles.barItem}>
          <Text style={styles.barValue}>{d.value}</Text>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { height: `${(d.value / max) * 100}%`, backgroundColor: d.color }]} />
          </View>
          <Text style={styles.barLabel}>{d.label}</Text>
        </View>
      ))}
    </View>
  );
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  // Mock data — replace with real API calls
  const stats = [
    { label: 'Total Faculty',       value: 42,  sub: '3 new this month',  color: COLORS.adminColor,   icon: '👩‍🏫' },
    { label: 'Pending Evaluations', value: 18,  sub: 'Due this week',      color: COLORS.warning,      icon: '⏳' },
    { label: 'Completed',           value: 156, sub: 'This semester',      color: COLORS.success,      icon: '✅' },
    { label: 'Total Evaluators',    value: 310, sub: 'Students + Peers',   color: COLORS.facultyColor, icon: '👥' },
  ];

  const deptData = [
    { label: 'Math',    value: 85, color: COLORS.adminColor },
    { label: 'Science', value: 78, color: COLORS.facultyColor },
    { label: 'English', value: 91, color: COLORS.success },
    { label: 'PE',      value: 72, color: COLORS.warning },
    { label: 'Values',  value: 88, color: COLORS.peerColor },
  ];

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Header ─────────────────────────────────────── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={require('../../../assets/logo_school.png')} style={styles.headerLogo} />
            <View>
              <Text style={styles.headerGreeting}>Good day, {user?.first_name}!</Text>
              <Text style={styles.headerRole}>Administrator</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* ── Page title ─────────────────────────────────── */}
        <View style={styles.pageTitleWrap}>
          <Text style={styles.pageTitle}>Dashboard Overview</Text>
          <Text style={styles.pageSubtitle}>Academic Year 2025–2026 · 2nd Semester</Text>
        </View>

        {/* ── Stat Cards ─────────────────────────────────── */}
        <View style={[styles.statsGrid, isTablet && styles.statsGridTablet]}>
          {stats.map((s) => <StatCard key={s.label} {...s} />)}
        </View>

        {/* ── Department Performance ─────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Avg Score by Department</Text>
          <View style={styles.card}>
            <BarChart data={deptData} />
          </View>
        </View>

        {/* ── Quick Actions ──────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {[
              { label: 'Add Faculty',       icon: '➕', color: COLORS.adminColor },
              { label: 'Add Student',       icon: '🎓', color: COLORS.studentColor },
              { label: 'View Reports',      icon: '📊', color: COLORS.facultyColor },
              { label: 'Manage Accounts',   icon: '⚙️', color: COLORS.peerColor },
            ].map((a) => (
              <TouchableOpacity key={a.label} style={[styles.actionCard, { borderColor: a.color + '40' }]}>
                <Text style={styles.actionIcon}>{a.icon}</Text>
                <Text style={[styles.actionLabel, { color: a.color }]}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Recent Activity ────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.card}>
            {[
              { text: 'Maria Santos submitted evaluation for Prof. Reyes', time: '2m ago', type: 'eval' },
              { text: 'New faculty account created: Mr. Juan dela Cruz',   time: '1h ago', type: 'user' },
              { text: 'Evaluation period extended to Dec 20',              time: '3h ago', type: 'info' },
              { text: 'Peer evaluation form submitted by Dr. Aguilar',     time: '5h ago', type: 'eval' },
            ].map((item, i) => (
              <View key={i} style={[styles.activityRow, i > 0 && styles.activityBorder]}>
                <View style={[styles.activityDot, {
                  backgroundColor: item.type === 'eval' ? COLORS.success
                    : item.type === 'user' ? COLORS.facultyColor : COLORS.warning
                }]} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.activityText}>{item.text}</Text>
                  <Text style={styles.activityTime}>{item.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:            { flex: 1, backgroundColor: COLORS.background },
  header:          { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.primary, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  headerLeft:      { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  headerLogo:      { width: 40, height: 40, borderRadius: 20 },
  headerGreeting:  { color: COLORS.white, fontSize: FONTS.sizes.md, fontWeight: '700' },
  headerRole:      { color: 'rgba(255,255,255,0.7)', fontSize: FONTS.sizes.xs },
  logoutBtn:       { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.full },
  logoutText:      { color: COLORS.white, fontSize: FONTS.sizes.sm, fontWeight: '600' },
  pageTitleWrap:   { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg, paddingBottom: SPACING.sm },
  pageTitle:       { fontSize: FONTS.sizes.xl, fontWeight: '800', color: COLORS.textPrimary },
  pageSubtitle:    { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginTop: 2 },
  statsGrid:       { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: SPACING.md, gap: SPACING.sm },
  statsGridTablet: { justifyContent: 'space-between' },
  statCard: {
    flex: 1, minWidth: (width - 48) / 2 - 4,
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: SPACING.md, borderLeftWidth: 4, ...SHADOW.sm,
  },
  statIcon:    { fontSize: 24, marginBottom: 4 },
  statValue:   { fontSize: FONTS.sizes.xxl, fontWeight: '800' },
  statLabel:   { fontSize: FONTS.sizes.sm, color: COLORS.textPrimary, fontWeight: '600', marginTop: 2 },
  statSub:     { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 2 },
  section:          { paddingHorizontal: SPACING.lg, marginTop: SPACING.lg },
  sectionTitle:     { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  card:             { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, ...SHADOW.sm },
  chartWrap:        { flexDirection: 'row', alignItems: 'flex-end', gap: 12, height: 140 },
  barItem:          { flex: 1, alignItems: 'center', height: '100%', justifyContent: 'flex-end' },
  barValue:         { fontSize: FONTS.sizes.xs, fontWeight: '700', color: COLORS.textSecondary, marginBottom: 4 },
  barTrack:         { width: '100%', height: 100, backgroundColor: COLORS.borderLight, borderRadius: 4, overflow: 'hidden', justifyContent: 'flex-end' },
  barFill:          { width: '100%', borderRadius: 4 },
  barLabel:         { fontSize: 10, color: COLORS.textMuted, marginTop: 4, textAlign: 'center' },
  actionsGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  actionCard: {
    flex: 1, minWidth: (width - 64) / 2 - 4,
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: SPACING.md, alignItems: 'center', borderWidth: 1.5,
    ...SHADOW.sm,
  },
  actionIcon:  { fontSize: 28, marginBottom: 6 },
  actionLabel: { fontSize: FONTS.sizes.sm, fontWeight: '700', textAlign: 'center' },
  activityRow:   { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm, paddingVertical: SPACING.sm },
  activityBorder:{ borderTopWidth: 1, borderTopColor: COLORS.borderLight },
  activityDot:   { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  activityText:  { fontSize: FONTS.sizes.sm, color: COLORS.textPrimary, flex: 1 },
  activityTime:  { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 2 },
});
