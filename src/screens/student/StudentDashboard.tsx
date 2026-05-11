// ============================================================
//  FPES — Student Evaluator Dashboard
// ============================================================
import React from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, Image, TouchableOpacity,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOW } from '../../constants/theme';

const ASSIGNED = [
  { id: 1, name: 'Prof. Maria Santos',     subject: 'Mathematics 101',     status: 'pending',   due: 'Dec 15, 2025' },
  { id: 2, name: 'Dr. Jose Reyes',         subject: 'Science & Technology', status: 'completed', due: 'Dec 15, 2025' },
  { id: 3, name: 'Mrs. Ana Garcia',        subject: 'English Composition',  status: 'pending',   due: 'Dec 15, 2025' },
  { id: 4, name: 'Mr. Roberto Fernandez',  subject: 'Values Education',     status: 'pending',   due: 'Dec 15, 2025' },
];

export default function StudentDashboard({ navigation }: any) {
  const { user, logout } = useAuth();
  const pending   = ASSIGNED.filter((a) => a.status === 'pending').length;
  const completed = ASSIGNED.filter((a) => a.status === 'completed').length;

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={require('../../../assets/logo_school.png')} style={styles.logo} />
            <View>
              <Text style={styles.greeting}>Hi, {user?.first_name}!</Text>
              <Text style={styles.subtext}>Student Evaluator</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderTopColor: COLORS.warning }]}>
            <Text style={[styles.statVal, { color: COLORS.warning }]}>{pending}</Text>
            <Text style={styles.statLbl}>Pending</Text>
          </View>
          <View style={[styles.statCard, { borderTopColor: COLORS.success }]}>
            <Text style={[styles.statVal, { color: COLORS.success }]}>{completed}</Text>
            <Text style={styles.statLbl}>Completed</Text>
          </View>
          <View style={[styles.statCard, { borderTopColor: COLORS.studentColor }]}>
            <Text style={[styles.statVal, { color: COLORS.studentColor }]}>{ASSIGNED.length}</Text>
            <Text style={styles.statLbl}>Total</Text>
          </View>
        </View>

        {/* Assigned evaluations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Assigned Faculty Evaluations</Text>
          {ASSIGNED.map((item) => (
            <View key={item.id} style={styles.evalCard}>
              <View style={styles.evalLeft}>
                <View style={[styles.statusDot, { backgroundColor: item.status === 'completed' ? COLORS.success : COLORS.warning }]} />
                <View>
                  <Text style={styles.evalName}>{item.name}</Text>
                  <Text style={styles.evalSubject}>{item.subject}</Text>
                  <Text style={styles.evalDue}>Due: {item.due}</Text>
                </View>
              </View>
              {item.status === 'pending' ? (
                <TouchableOpacity
                  style={styles.evalBtn}
                  onPress={() => navigation?.navigate('EvaluationForm', { facultyName: item.name })}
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
  header:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.studentColor, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  headerLeft:  { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  logo:        { width: 38, height: 38, borderRadius: 19 },
  greeting:    { color: COLORS.white, fontSize: FONTS.sizes.md, fontWeight: '700' },
  subtext:     { color: 'rgba(255,255,255,0.7)', fontSize: FONTS.sizes.xs },
  logoutBtn:   { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.full },
  logoutText:  { color: COLORS.white, fontSize: FONTS.sizes.sm, fontWeight: '600' },
  statsRow:    { flexDirection: 'row', gap: SPACING.sm, padding: SPACING.lg },
  statCard:    { flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.md, alignItems: 'center', borderTopWidth: 4, ...SHADOW.sm },
  statVal:     { fontSize: FONTS.sizes.xxl, fontWeight: '900' },
  statLbl:     { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 2 },
  section:     { paddingHorizontal: SPACING.lg },
  sectionTitle:{ fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  evalCard:    { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.sm, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', ...SHADOW.sm },
  evalLeft:    { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, flex: 1 },
  statusDot:   { width: 10, height: 10, borderRadius: 5, marginTop: 2 },
  evalName:    { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.textPrimary },
  evalSubject: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginTop: 1 },
  evalDue:     { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 1 },
  evalBtn:     { backgroundColor: COLORS.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.md },
  evalBtnText: { color: COLORS.white, fontSize: FONTS.sizes.xs, fontWeight: '700' },
  doneTag:     { backgroundColor: COLORS.successLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.md },
  doneTagText: { color: COLORS.success, fontSize: FONTS.sizes.xs, fontWeight: '700' },
});
