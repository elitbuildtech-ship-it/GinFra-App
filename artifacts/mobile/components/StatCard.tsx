import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: keyof typeof Feather.glyphMap;
  iconBg: string;
  trend?: string;
  trendUp?: boolean;
}

export function StatCard({ title, value, icon, iconBg, trend, trendUp }: StatCardProps) {
  const colors = useColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.row}>
        <View style={[styles.iconWrap, { backgroundColor: iconBg + "15" }]}>
          <Feather name={icon} size={18} color={iconBg} />
        </View>
        {trend ? (
          <View style={[styles.trendBadge, { backgroundColor: trendUp ? colors.success + "15" : colors.destructive + "15" }]}>
            <Feather name={trendUp ? "trending-up" : "trending-down"} size={10} color={trendUp ? colors.success : colors.destructive} />
            <Text style={[styles.trendText, { color: trendUp ? colors.success : colors.destructive }]}>{trend}</Text>
          </View>
        ) : null}
      </View>
      <Text style={[styles.value, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.title, { color: colors.mutedForeground }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: "47%",
    flex: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  trendBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    gap: 2,
  },
  trendText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  value: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginBottom: 2,
  },
  title: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
});
