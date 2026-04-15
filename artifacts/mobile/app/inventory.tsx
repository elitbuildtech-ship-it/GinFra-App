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

const INVENTORY_FIELDS = [
  { key: "name", label: "Item Name", placeholder: "e.g. Cement Bags" },
  { key: "category", label: "Category", placeholder: "Building Material, Finishing..." },
  { key: "quantity", label: "Quantity", placeholder: "e.g. 250", keyboardType: "numeric" as const },
  { key: "unit", label: "Unit", placeholder: "bags, tons, pieces..." },
  { key: "location", label: "Location", placeholder: "Site name" },
];

export default function InventoryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { inventory, addInventoryItem } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const handleAdd = () => {
    if (!formValues.name) return;
    const qty = Number(formValues.quantity) || 0;
    addInventoryItem({
      name: formValues.name,
      category: formValues.category || "General",
      quantity: qty,
      unit: formValues.unit || "units",
      location: formValues.location || "",
      status: qty === 0 ? "out_of_stock" : qty < 50 ? "low_stock" : "in_stock",
      lastUpdated: new Date().toISOString().split("T")[0],
    });
    setFormValues({});
    setShowAdd(false);
  };

  return (
    <>
      <Stack.Screen options={{ title: "Inventory", headerBackTitle: "Back" }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[styles.count, { color: colors.mutedForeground }]}>{inventory.length} items</Text>
          <Pressable
            style={({ pressed }) => [styles.addBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              setShowAdd(true);
            }}
          >
            <Feather name="plus" size={16} color={colors.primaryForeground} />
            <Text style={[styles.addText, { color: colors.primaryForeground }]}>Add Item</Text>
          </Pressable>
        </View>

        <FlatList
          data={inventory}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 20 }]}
          scrollEnabled={inventory.length > 0}
          renderItem={({ item }) => (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardRow}>
                <View style={[styles.itemIcon, { backgroundColor: colors.muted }]}>
                  <Feather name="package" size={18} color={colors.primary} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={[styles.itemName, { color: colors.foreground }]}>{item.name}</Text>
                  <Text style={[styles.itemCat, { color: colors.mutedForeground }]}>{item.category}</Text>
                </View>
                <StatusBadge status={item.status} />
              </View>
              <View style={[styles.detailRow, { borderTopColor: colors.border }]}>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailLabel, { color: colors.mutedForeground }]}>Qty</Text>
                  <Text style={[styles.detailVal, { color: colors.foreground }]}>{item.quantity} {item.unit}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailLabel, { color: colors.mutedForeground }]}>Location</Text>
                  <Text style={[styles.detailVal, { color: colors.foreground }]}>{item.location}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailLabel, { color: colors.mutedForeground }]}>Updated</Text>
                  <Text style={[styles.detailVal, { color: colors.foreground }]}>{item.lastUpdated}</Text>
                </View>
              </View>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          ListEmptyComponent={<EmptyState icon="package" title="No inventory" subtitle="Add your first inventory item" />}
        />

        <FormModal
          visible={showAdd}
          title="Add Inventory Item"
          fields={INVENTORY_FIELDS}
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
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 10,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cardInfo: { flex: 1 },
  itemName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  itemCat: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 1 },
  detailRow: {
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 16,
  },
  detailItem: { flex: 1 },
  detailLabel: { fontSize: 10, fontFamily: "Inter_400Regular" },
  detailVal: { fontSize: 12, fontFamily: "Inter_600SemiBold", marginTop: 1 },
});
