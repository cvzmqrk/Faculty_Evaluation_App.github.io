// ============================================================
//  FPES — Root App Navigator (role-based routing)
// ============================================================
import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/theme';

// ── Auth screens ─────────────────────────────────────────────
import LoginScreen from '../screens/auth/LoginScreen';

// ── Role dashboards ──────────────────────────────────────────
import AdminDashboard   from '../screens/admin/AdminDashboard';
import FacultyDashboard from '../screens/faculty/FacultyDashboard';
import StudentDashboard from '../screens/student/StudentDashboard';
import PeerDashboard    from '../screens/peer/PeerDashboard';

// ── Shared screens ───────────────────────────────────────────
import EvaluationForm from '../screens/student/EvaluationForm';

const Stack = createNativeStackNavigator();

function LoadingScreen() {
  return (
    <View style={styles.loading}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
}

export default function AppNavigator() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <LoadingScreen />;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {!isAuthenticated ? (
          // ── Unauthenticated ──────────────────────────────
          <Stack.Screen name="Login" component={LoginScreen} />

        ) : user?.role === 'admin' ? (
          // ── Admin ────────────────────────────────────────
          <>
            <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
          </>

        ) : user?.role === 'faculty' ? (
          // ── Faculty ──────────────────────────────────────
          <>
            <Stack.Screen name="FacultyDashboard" component={FacultyDashboard} />
          </>

        ) : user?.role === 'student' ? (
          // ── Student ──────────────────────────────────────
          <>
            <Stack.Screen name="StudentDashboard" component={StudentDashboard} />
            <Stack.Screen
              name="EvaluationForm"
              component={EvaluationForm}
              options={{ headerShown: false }}
            />
          </>

        ) : user?.role === 'peer' ? (
          // ── Peer ─────────────────────────────────────────
          <>
            <Stack.Screen name="PeerDashboard" component={PeerDashboard} />
            <Stack.Screen
              name="EvaluationForm"
              component={EvaluationForm}
              options={{ headerShown: false }}
            />
          </>

        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
});
