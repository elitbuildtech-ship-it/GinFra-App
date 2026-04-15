import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Activity } from "@/context/AppContext";

const TYPE_COLORS: Record<string, string> = {
  lead: "#2563EB",
  visit: "#10B981",
  expense: "#F59E0B",
  attendance: "#8B5CF6",
  deal: "#EC4899",
};

export function ActivityItem({ activity }: { activity: Activity }) {
  const colors = useColors();
  const typeColor = TYPE_COLORS[activity.type] || colors.primary;

  return (
    <View style={styles.container}>
      <View style={styles.lineColumn}>
        <View style={[styles.dot, { backgroundColor: typeColor }]}>
          <Feather name={activity.icon as keyof typeof Feather.glyphMap} size={12} color="#FFF" />
        </View>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
      </View>
      <View style={[styles.content, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.message, { color: colors.foreground }]}>{activity.message}</Text>
        <Text style={[styles.time, { color: colors.mutedForeground }]}>{activity.timestamp}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 12,
    minHeight: 60,
  },
  lineColumn: {
    alignItems: "center",
    width: 28,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  message: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    lineHeight: 18,
  },
  time: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
});
