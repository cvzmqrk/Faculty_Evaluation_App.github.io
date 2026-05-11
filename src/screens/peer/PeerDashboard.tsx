// ============================================================
//  FPES — Peer Evaluator Dashboard
// ============================================================
import React from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, Image, TouchableOpacity,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOW } from '../../constants/theme';

const PEERS = [
  { id: 1, name: 'Prof. Ana Lim',        dept: 'Mathematics',        status: 'pending',   due: 'Dec 15, 2025' },
  { id: 2, name: 'Dr. Roberto Cruz',     dept: 'Science Department',  status: 'completed', due: 'Dec 15, 2025' },
  { id: 3, name: 'Mrs. Carla Mendoza',   dept: 'English Department',  status: 'pending',   due: 'Dec 15, 2025' },
];

export default function PeerDashboard({ navigation }: any) {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={require('../../../assets/logo_school.png')} style={styles.logo} />
            <View>
              <Text style={styles.greeting}>Hi, {user?.first_name}!</Text>
              <Text style={styles.subtext}>{user?.department || 'Peer Evaluator'}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* Info banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerIcon}>ℹ️</Text>
          <Text style={styles.infoBannerText}>
            Peer evaluations are confidential. Please provide honest and professional feedback.
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Assigned',  value: PEERS.length, color: COLORS.peerColor },
            { label: 'Pending',   value: PEERS.filter(p => p.status === 'pending').length,   color: COLORS.warning },
            { label: 'Completed', value: PEERS.filter(p => p.status === 'completed').length, color: COLORS.success },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { borderTopColor: s.color }]}>
              <Text style={[styles.statVal, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLbl}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Peer list */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Assigned Peer Evaluations</Text>
          {PEERS.map((p) => (
            <View key={p.id} style={styles.peerCard}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{p.name.split(' ')[1]?.[0] || '?'}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.peerName}>{p.name}</Text>
                <Text style={styles.peerDept}>{p.dept}</Text>
                <Text style={styles.peerDue}>Due: {p.due}</Text>
              </View>
              {p.status === 'pending' ? (
                <TouchableOpacity
                  style={styles.evalBtn}
                  onPress={() => navigation?.navigate('EvaluationForm', { facultyName: p.name })}
                >
                  <Text style={styles.evalBtnText}>Evaluate</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.doneTag}>
                  <Text style={styles.doneTagText}>Done ✓</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:        { flex: 1, backgroundColor: COLORS.background },
  header:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.peerColor, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  headerLeft:  { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  logo:        { width: 38, height: 38, borderRadius: 19 },
  greeting:    { color: COLORS.white, fontSize: FONTS.sizes.md, fontWeight: '700' },
  subtext:     { color: 'rgba(255,255,255,0.7)', fontSize: FONTS.sizes.xs },
  logoutBtn:   { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.full },
  logoutText:  { color: COLORS.white, fontSize: FONTS.sizes.sm, fontWeight: '600' },
  infoBanner:  { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm, backgroundColor: COLORS.infoLight, margin: SPACING.lg, borderRadius: RADIUS.lg, padding: SPACING.md },
  infoBannerIcon: { fontSize: 18 },
  infoBannerText: { flex: 1, fontSize: FONTS.sizes.sm, color: COLORS.info, lineHeight: 20 },
  statsRow:    { flexDirection: 'row', gap: SPACING.sm, paddingHorizontal: SPACING.lg, marginBottom: SPACING.sm },
  statCard:    { flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.md, alignItems: 'center', borderTopWidth: 4, ...SHADOW.sm },
  statVal:     { fontSize: FONTS.sizes.xxl, fontWeight: '900' },
  statLbl:     { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 2 },
  section:     { paddingHorizontal: SPACING.lg },
  sectionTitle:{ fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  peerCard:    { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.sm, flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, ...SHADOW.sm },
  avatarCircle:{ width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.peerColor + '20', alignItems: 'center', justifyContent: 'center' },
  avatarText:  { fontSize: FONTS.sizes.lg, fontWeight: '800', color: COLORS.peerColor },
  peerName:    { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.textPrimary },
  peerDept:    { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginTop: 1 },
  peerDue:     { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 1 },
  evalBtn:     { backgroundColor: COLORS.peerColor, paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.md },
  evalBtnText: { color: COLORS.white, fontSize: FONTS.sizes.xs, fontWeight: '700' },
  doneTag:     { backgroundColor: COLORS.successLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.md },
  doneTagText: { color: COLORS.success, fontSize: FONTS.sizes.xs, fontWeight: '700' },
});
