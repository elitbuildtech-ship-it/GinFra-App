import React from "react";
import { StyleSheet, Text, View } from "react-native";

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  present: { bg: "#10B98115", text: "#10B981" },
  absent: { bg: "#EF444415", text: "#EF4444" },
  half_day: { bg: "#F59E0B15", text: "#F59E0B" },
  leave: { bg: "#8B5CF615", text: "#8B5CF6" },
  pending: { bg: "#F59E0B15", text: "#F59E0B" },
  approved: { bg: "#10B98115", text: "#10B981" },
  rejected: { bg: "#EF444415", text: "#EF4444" },
  scheduled: { bg: "#2563EB15", text: "#2563EB" },
  completed: { bg: "#10B98115", text: "#10B981" },
  cancelled: { bg: "#EF444415", text: "#EF4444" },
  in_stock: { bg: "#10B98115", text: "#10B981" },
  low_stock: { bg: "#F59E0B15", text: "#F59E0B" },
  out_of_stock: { bg: "#EF444415", text: "#EF4444" },
  active: { bg: "#10B98115", text: "#10B981" },
  inactive: { bg: "#6B728015", text: "#6B7280" },
  buyer: { bg: "#2563EB15", text: "#2563EB" },
  seller: { bg: "#EC489915", text: "#EC4899" },
  investor: { bg: "#F59E0B15", text: "#F59E0B" },
  tenant: { bg: "#8B5CF615", text: "#8B5CF6" },
};

export function StatusBadge({ status }: { status: string }) {
  const config = STATUS_COLORS[status] || { bg: "#6B728015", text: "#6B7280" };
  const label = status.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
});
