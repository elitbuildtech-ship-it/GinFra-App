import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Lead } from "@/context/AppContext";

const STAGE_CONFIG: Record<string, { label: string; color: string }> = {
  new: { label: "New", color: "#2563EB" },
  contacted: { label: "Contacted", color: "#8B5CF6" },
  site_visit: { label: "Site Visit", color: "#F59E0B" },
  negotiation: { label: "Negotiation", color: "#EC4899" },
  closed: { label: "Closed", color: "#10B981" },
};

export function LeadCard({ lead, onPress }: { lead: Lead; onPress?: () => void }) {
  const colors = useColors();
  const stage = STAGE_CONFIG[lead.stage];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.85 : 1 },
      ]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.();
      }}
    >
      <View style={styles.topRow}>
        <View style={styles.nameRow}>
          <View style={[styles.avatar, { backgroundColor: stage.color + "20" }]}>
            <Text style={[styles.avatarText, { color: stage.color }]}>
              {lead.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </Text>
          </View>
          <View style={styles.nameCol}>
            <Text style={[styles.name, { color: colors.foreground }]}>{lead.name}</Text>
            <Text style={[styles.property, { color: colors.mutedForeground }]}>{lead.property}</Text>
          </View>
        </View>
        <View style={[styles.stageBadge, { backgroundColor: stage.color + "15" }]}>
          <Text style={[styles.stageText, { color: stage.color }]}>{stage.label}</Text>
        </View>
      </View>
      <View style={[styles.bottomRow, { borderTopColor: colors.border }]}>
        <View style={styles.infoItem}>
          <Feather name="indian-rupee" size={12} color={colors.mutedForeground} />
          <Text style={[styles.infoText, { color: colors.mutedForeground }]}>{lead.budget}</Text>
        </View>
        <View style={styles.infoItem}>
          <Feather name="tag" size={12} color={colors.mutedForeground} />
          <Text style={[styles.infoText, { color: colors.mutedForeground }]}>{lead.source}</Text>
        </View>
        <View style={styles.infoItem}>
          <Feather name="user" size={12} color={colors.mutedForeground} />
          <Text style={[styles.infoText, { color: colors.mutedForeground }]}>{lead.assignedTo}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 14,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  nameCol: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  property: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
  stageBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  stageText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  bottomRow: {
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 16,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  infoText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
