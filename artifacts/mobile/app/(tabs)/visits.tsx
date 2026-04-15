import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { FormModal } from "@/components/FormModal";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const VISIT_FIELDS = [
  { key: "leadName", label: "Lead Name", placeholder: "Enter lead name" },
  { key: "property", label: "Property", placeholder: "Property name" },
  { key: "date", label: "Date", placeholder: "YYYY-MM-DD" },
  { key: "time", label: "Time", placeholder: "e.g. 10:00 AM" },
  { key: "notes", label: "Notes", placeholder: "Any notes..." },
  { key: "assignedTo", label: "Assigned To", placeholder: "Agent name" },
];

export default function VisitsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { siteVisits, addSiteVisit } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const handleAdd = () => {
    if (!formValues.leadName) return;
    addSiteVisit({
      leadName: formValues.leadName,
      property: formValues.property || "",
      date: formValues.date || new Date().toISOString().split("T")[0],
      time: formValues.time || "TBD",
      status: "scheduled",
      notes: formValues.notes || "",
      assignedTo: formValues.assignedTo || "",
    });
    setFormValues({});
    setShowAdd(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>{siteVisits.length} visits</Text>
        <Pressable
          style={({ pressed }) => [styles.addBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setShowAdd(true);
          }}
        >
          <Feather name="plus" size={16} color={colors.primaryForeground} />
          <Text style={[styles.addText, { color: colors.primaryForeground }]}>Add Visit</Text>
        </Pressable>
      </View>

      <FlatList
        data={siteVisits}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84 }]}
        scrollEnabled={siteVisits.length > 0}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.cardTop}>
              <View style={styles.cardInfo}>
                <Text style={[styles.cardName, { color: colors.foreground }]}>{item.leadName}</Text>
                <Text style={[styles.cardProp, { color: colors.mutedForeground }]}>{item.property}</Text>
              </View>
              <StatusBadge status={item.status} />
            </View>
            <View style={[styles.cardBottom, { borderTopColor: colors.border }]}>
              <View style={styles.detailItem}>
                <Feather name="calendar" size={12} color={colors.mutedForeground} />
                <Text style={[styles.detailText, { color: colors.mutedForeground }]}>{item.date}</Text>
              </View>
              <View style={styles.detailItem}>
                <Feather name="clock" size={12} color={colors.mutedForeground} />
                <Text style={[styles.detailText, { color: colors.mutedForeground }]}>{item.time}</Text>
              </View>
              <View style={styles.detailItem}>
                <Feather name="user" size={12} color={colors.mutedForeground} />
                <Text style={[styles.detailText, { color: colors.mutedForeground }]}>{item.assignedTo}</Text>
              </View>
            </View>
            {item.notes ? (
              <View style={styles.notesRow}>
                <Feather name="file-text" size={12} color={colors.mutedForeground} />
                <Text style={[styles.notesText, { color: colors.mutedForeground }]}>{item.notes}</Text>
              </View>
            ) : null}
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<EmptyState icon="map-pin" title="No site visits" subtitle="Schedule your first site visit" />}
      />

      <FormModal
        visible={showAdd}
        title="Add Site Visit"
        fields={VISIT_FIELDS}
        values={formValues}
        onChangeValue={(k, v) => setFormValues(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleAdd}
        onClose={() => setShowAdd(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  count: { fontSize: 13, fontFamily: "Inter_400Regular" },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  addText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  list: { paddingHorizontal: 16 },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 14,
  },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  cardProp: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  cardBottom: {
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 16,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  detailText: { fontSize: 11, fontFamily: "Inter_400Regular" },
  notesRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  notesText: { fontSize: 12, fontFamily: "Inter_400Regular", flex: 1 },
});
