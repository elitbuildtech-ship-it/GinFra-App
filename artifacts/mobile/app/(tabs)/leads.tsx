import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { FormModal } from "@/components/FormModal";
import { LeadCard } from "@/components/LeadCard";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const STAGES = ["all", "new", "contacted", "site_visit", "negotiation", "closed"] as const;
const STAGE_LABELS: Record<string, string> = {
  all: "All",
  new: "New",
  contacted: "Contacted",
  site_visit: "Visit",
  negotiation: "Negotiation",
  closed: "Closed",
};

const LEAD_FIELDS = [
  { key: "name", label: "Full Name", placeholder: "Enter lead name" },
  { key: "phone", label: "Phone", placeholder: "+91 XXXXX XXXXX", keyboardType: "phone-pad" as const },
  { key: "budget", label: "Budget", placeholder: "e.g. 50L, 1Cr" },
  { key: "source", label: "Source", placeholder: "Website, Referral, Walk-in..." },
  { key: "property", label: "Property", placeholder: "Property name" },
  { key: "assignedTo", label: "Assigned To", placeholder: "Agent name" },
];

export default function LeadsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { leads, addLead } = useApp();
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const filtered = leads.filter(l => {
    if (filter !== "all" && l.stage !== filter) return false;
    if (search && !l.name.toLowerCase().includes(search.toLowerCase()) && !l.property.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleAdd = () => {
    if (!formValues.name) return;
    addLead({
      name: formValues.name,
      phone: formValues.phone || "",
      budget: formValues.budget || "",
      source: formValues.source || "Direct",
      property: formValues.property || "",
      assignedTo: formValues.assignedTo || "",
      stage: "new",
    });
    setFormValues({});
    setShowAdd(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.searchRow, { backgroundColor: colors.background }]}>
        <View style={[styles.searchBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search leads..."
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <Pressable
          style={({ pressed }) => [styles.addBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setShowAdd(true);
          }}
        >
          <Feather name="plus" size={20} color={colors.primaryForeground} />
        </Pressable>
      </View>

      <View style={styles.filters}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={STAGES}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => (
            <Pressable
              style={[
                styles.filterChip,
                {
                  backgroundColor: filter === item ? colors.primary : colors.muted,
                  borderColor: filter === item ? colors.primary : colors.border,
                },
              ]}
              onPress={() => {
                Haptics.selectionAsync();
                setFilter(item);
              }}
            >
              <Text style={[styles.filterText, { color: filter === item ? colors.primaryForeground : colors.mutedForeground }]}>
                {STAGE_LABELS[item]}
              </Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84 }]}
        scrollEnabled={filtered.length > 0}
        renderItem={({ item }) => <LeadCard lead={item} />}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<EmptyState icon="users" title="No leads found" subtitle="Add a new lead or change filters" />}
      />

      <FormModal
        visible={showAdd}
        title="Add New Lead"
        fields={LEAD_FIELDS}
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
  searchRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    gap: 8,
    height: 42,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  addBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  filters: { paddingBottom: 6 },
  filterList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
});
