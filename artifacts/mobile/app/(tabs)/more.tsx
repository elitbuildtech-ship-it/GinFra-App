import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

interface MenuItemProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}

function MenuItem({ icon, label, subtitle, color, onPress }: MenuItemProps) {
  const colors = useColors();
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.85 : 1 }]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
    >
      <View style={[styles.menuIcon, { backgroundColor: color + "15" }]}>
        <Feather name={icon} size={18} color={color} />
      </View>
      <View style={styles.menuInfo}>
        <Text style={[styles.menuLabel, { color: colors.foreground }]}>{label}</Text>
        <Text style={[styles.menuSub, { color: colors.mutedForeground }]}>{subtitle}</Text>
      </View>
      <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
    </Pressable>
  );
}

export default function MoreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { attendance, inventory, clients } = useApp();

  const topPadding = Platform.OS === "web" ? 67 : 0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84, paddingTop: topPadding }}
    >
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Attendance Today</Text>
      <View style={[styles.attendanceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {attendance.map(record => (
          <View key={record.id} style={[styles.attendRow, { borderBottomColor: colors.border }]}>
            <View style={styles.attendInfo}>
              <Text style={[styles.attendName, { color: colors.foreground }]}>{record.name}</Text>
              <Text style={[styles.attendTime, { color: colors.mutedForeground }]}>
                {record.checkIn !== "-" ? `${record.checkIn} - ${record.checkOut}` : "Not checked in"}
              </Text>
            </View>
            <StatusBadge status={record.status} />
          </View>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Modules</Text>
      <View style={styles.menuGroup}>
        <MenuItem
          icon="package"
          label="Inventory"
          subtitle={`${inventory.length} items tracked`}
          color="#2563EB"
          onPress={() => router.push("/inventory")}
        />
        <MenuItem
          icon="users"
          label="CRM / Clients"
          subtitle={`${clients.length} clients`}
          color="#10B981"
          onPress={() => router.push("/clients")}
        />
        <MenuItem
          icon="bar-chart-2"
          label="Reports"
          subtitle="View analytics and reports"
          color="#F59E0B"
          onPress={() => router.push("/reports")}
        />
        <MenuItem
          icon="settings"
          label="Settings"
          subtitle="App preferences and profile"
          color="#8B5CF6"
          onPress={() => router.push("/settings")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  attendanceCard: {
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  attendRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderBottomWidth: 1,
  },
  attendInfo: { flex: 1 },
  attendName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  attendTime: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  menuGroup: {
    paddingHorizontal: 16,
    gap: 8,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  menuInfo: { flex: 1 },
  menuLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  menuSub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 1 },
});
