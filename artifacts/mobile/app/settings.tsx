import { Feather } from "@expo/vector-icons";
import { Stack } from "expo-router";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

interface SettingsRowProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value?: string;
  color?: string;
  showArrow?: boolean;
}

function SettingsRow({ icon, label, value, color, showArrow = true }: SettingsRowProps) {
  const colors = useColors();
  return (
    <Pressable
      style={({ pressed }) => [styles.row, { borderBottomColor: colors.border, opacity: pressed ? 0.8 : 1 }]}
      onPress={() => Haptics.selectionAsync()}
    >
      <View style={[styles.rowIcon, { backgroundColor: (color || colors.primary) + "15" }]}>
        <Feather name={icon} size={16} color={color || colors.primary} />
      </View>
      <Text style={[styles.rowLabel, { color: colors.foreground }]}>{label}</Text>
      {value ? <Text style={[styles.rowValue, { color: colors.mutedForeground }]}>{value}</Text> : null}
      {showArrow ? <Feather name="chevron-right" size={16} color={colors.mutedForeground} /> : null}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <>
      <Stack.Screen options={{ title: "Settings", headerBackTitle: "Back" }} />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      >
        <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>AS</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.foreground }]}>Admin User</Text>
            <Text style={[styles.profileRole, { color: colors.mutedForeground }]}>Administrator</Text>
            <Text style={[styles.profileEmail, { color: colors.mutedForeground }]}>admin@ginfra.com</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Account</Text>
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingsRow icon="user" label="Profile" value="Edit" />
          <SettingsRow icon="lock" label="Password" value="Change" />
          <SettingsRow icon="bell" label="Notifications" value="On" />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Preferences</Text>
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingsRow icon="globe" label="Language" value="English" color="#10B981" />
          <SettingsRow icon="moon" label="Theme" value="System" color="#8B5CF6" />
          <SettingsRow icon="database" label="Data & Storage" color="#F59E0B" />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Organization</Text>
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingsRow icon="briefcase" label="Company" value="GINFRA" color="#2563EB" />
          <SettingsRow icon="users" label="Team Members" value="5" color="#EC4899" />
          <SettingsRow icon="shield" label="Roles & Permissions" color="#F59E0B" />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>About</Text>
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingsRow icon="info" label="Version" value="1.0.0" showArrow={false} />
          <SettingsRow icon="help-circle" label="Help & Support" color="#10B981" />
          <SettingsRow icon="file-text" label="Privacy Policy" />
        </View>

        <View style={styles.logoutSection}>
          <Pressable
            style={({ pressed }) => [styles.logoutBtn, { borderColor: colors.destructive, opacity: pressed ? 0.8 : 1 }]}
            onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)}
          >
            <Feather name="log-out" size={16} color={colors.destructive} />
            <Text style={[styles.logoutText, { color: colors.destructive }]}>Sign Out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#FFF" },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontFamily: "Inter_700Bold" },
  profileRole: { fontSize: 13, fontFamily: "Inter_500Medium", marginTop: 1 },
  profileEmail: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 6,
    letterSpacing: 0.5,
  },
  section: {
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 10,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  rowValue: { fontSize: 13, fontFamily: "Inter_400Regular" },
  logoutSection: {
    padding: 16,
    paddingTop: 24,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    gap: 8,
  },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
});
