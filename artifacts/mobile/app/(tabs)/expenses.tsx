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

const EXPENSE_FIELDS = [
  { key: "title", label: "Title", placeholder: "Enter expense title" },
  { key: "amount", label: "Amount (Rs)", placeholder: "e.g. 2500", keyboardType: "numeric" as const },
  { key: "category", label: "Category", placeholder: "Travel, Meals, Marketing..." },
  { key: "submittedBy", label: "Submitted By", placeholder: "Your name" },
];

export default function ExpensesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { expenses, addExpense } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const totalApproved = expenses.filter(e => e.status === "approved").reduce((s, e) => s + e.amount, 0);
  const totalPending = expenses.filter(e => e.status === "pending").reduce((s, e) => s + e.amount, 0);

  const handleAdd = () => {
    if (!formValues.title || !formValues.amount) return;
    addExpense({
      title: formValues.title,
      amount: Number(formValues.amount),
      category: formValues.category || "General",
      date: new Date().toISOString().split("T")[0],
      status: "pending",
      submittedBy: formValues.submittedBy || "",
      receipt: "",
    });
    setFormValues({});
    setShowAdd(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { backgroundColor: "#10B981" + "15", borderColor: "#10B981" + "30" }]}>
          <Text style={[styles.summaryLabel, { color: "#10B981" }]}>Approved</Text>
          <Text style={[styles.summaryValue, { color: "#10B981" }]}>Rs {totalApproved.toLocaleString()}</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: "#F59E0B" + "15", borderColor: "#F59E0B" + "30" }]}>
          <Text style={[styles.summaryLabel, { color: "#F59E0B" }]}>Pending</Text>
          <Text style={[styles.summaryValue, { color: "#F59E0B" }]}>Rs {totalPending.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.header}>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>{expenses.length} expenses</Text>
        <Pressable
          style={({ pressed }) => [styles.addBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setShowAdd(true);
          }}
        >
          <Feather name="plus" size={16} color={colors.primaryForeground} />
          <Text style={[styles.addBtnText, { color: colors.primaryForeground }]}>Add Expense</Text>
        </Pressable>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84 }]}
        scrollEnabled={expenses.length > 0}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.cardRow}>
              <View style={[styles.catIcon, { backgroundColor: colors.muted }]}>
                <Feather
                  name={item.category === "Travel" ? "navigation" : item.category === "Meals" ? "coffee" : item.category === "Marketing" ? "image" : "package"}
                  size={16}
                  color={colors.primary}
                />
              </View>
              <View style={styles.cardInfo}>
                <Text style={[styles.cardTitle, { color: colors.foreground }]}>{item.title}</Text>
                <Text style={[styles.cardSub, { color: colors.mutedForeground }]}>{item.category} - {item.date}</Text>
              </View>
              <View style={styles.cardRight}>
                <Text style={[styles.amount, { color: colors.foreground }]}>Rs {item.amount.toLocaleString()}</Text>
                <StatusBadge status={item.status} />
              </View>
            </View>
            <View style={[styles.submittedRow, { borderTopColor: colors.border }]}>
              <Feather name="user" size={11} color={colors.mutedForeground} />
              <Text style={[styles.submittedText, { color: colors.mutedForeground }]}>{item.submittedBy}</Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<EmptyState icon="credit-card" title="No expenses" subtitle="Submit your first expense" />}
      />

      <FormModal
        visible={showAdd}
        title="Add Expense"
        fields={EXPENSE_FIELDS}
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
  summaryRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 10,
  },
  summaryCard: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
  },
  summaryLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  summaryValue: { fontSize: 18, fontFamily: "Inter_700Bold", marginTop: 2 },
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
  addBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  list: { paddingHorizontal: 16 },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 10,
  },
  catIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  cardSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  cardRight: { alignItems: "flex-end", gap: 4 },
  amount: { fontSize: 14, fontFamily: "Inter_700Bold" },
  submittedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderTopWidth: 1,
  },
  submittedText: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
