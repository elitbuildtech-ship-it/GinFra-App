import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Stack } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { FormModal } from "@/components/FormModal";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const CLIENT_FIELDS = [
  { key: "name", label: "Full Name", placeholder: "Enter client name" },
  { key: "email", label: "Email", placeholder: "email@example.com", keyboardType: "email-address" as const },
  { key: "phone", label: "Phone", placeholder: "+91 XXXXX XXXXX", keyboardType: "phone-pad" as const },
  { key: "company", label: "Company", placeholder: "Company name (optional)" },
];

export default function ClientsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { clients, addClient } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const handleAdd = () => {
    if (!formValues.name) return;
    addClient({
      name: formValues.name,
      email: formValues.email || "",
      phone: formValues.phone || "",
      company: formValues.company || "-",
      type: "buyer",
      status: "active",
      totalDeals: 0,
      lastContact: new Date().toISOString().split("T")[0],
    });
    setFormValues({});
    setShowAdd(false);
  };

  return (
    <>
      <Stack.Screen options={{ title: "CRM / Clients", headerBackTitle: "Back" }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[styles.count, { color: colors.mutedForeground }]}>{clients.length} clients</Text>
          <Pressable
            style={({ pressed }) => [styles.addBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              setShowAdd(true);
            }}
          >
            <Feather name="plus" size={16} color={colors.primaryForeground} />
            <Text style={[styles.addText, { color: colors.primaryForeground }]}>Add Client</Text>
          </Pressable>
        </View>

        <FlatList
          data={clients}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 20 }]}
          scrollEnabled={clients.length > 0}
          renderItem={({ item }) => (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardTop}>
                <View style={[styles.avatar, { backgroundColor: colors.primary + "15" }]}>
                  <Text style={[styles.avatarText, { color: colors.primary }]}>
                    {item.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </Text>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={[styles.clientName, { color: colors.foreground }]}>{item.name}</Text>
                  <Text style={[styles.clientCompany, { color: colors.mutedForeground }]}>{item.company}</Text>
                </View>
                <View style={styles.badges}>
                  <StatusBadge status={item.type} />
                  <StatusBadge status={item.status} />
                </View>
              </View>
              <View style={[styles.cardBottom, { borderTopColor: colors.border }]}>
                <View style={styles.contactItem}>
                  <Feather name="mail" size={11} color={colors.mutedForeground} />
                  <Text style={[styles.contactText, { color: colors.mutedForeground }]}>{item.email}</Text>
                </View>
                <View style={styles.contactItem}>
                  <Feather name="phone" size={11} color={colors.mutedForeground} />
                  <Text style={[styles.contactText, { color: colors.mutedForeground }]}>{item.phone}</Text>
                </View>
                <View style={styles.contactItem}>
                  <Feather name="briefcase" size={11} color={colors.mutedForeground} />
                  <Text style={[styles.contactText, { color: colors.mutedForeground }]}>{item.totalDeals} deals</Text>
                </View>
              </View>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          ListEmptyComponent={<EmptyState icon="users" title="No clients" subtitle="Add your first client" />}
        />

        <FormModal
          visible={showAdd}
          title="Add Client"
          fields={CLIENT_FIELDS}
          values={formValues}
          onChangeValue={(k, v) => setFormValues(prev => ({ ...prev, [k]: v }))}
          onSubmit={handleAdd}
          onClose={() => setShowAdd(false)}
        />
      </View>
    </>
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
  card: { borderRadius: 12, borderWidth: 1, overflow: "hidden" },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  cardInfo: { flex: 1 },
  clientName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  clientCompany: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 1 },
  badges: { gap: 4 },
  cardBottom: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 14,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  contactText: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
