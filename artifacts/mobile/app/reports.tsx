import { Feather } from "@expo/vector-icons";
import { Stack } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

function BarChart({ data, maxVal, colors: c }: { data: { label: string; value: number; color: string }[]; maxVal: number; colors: Record<string, string> }) {
  return (
    <View style={barStyles.container}>
      {data.map(item => (
        <View key={item.label} style={barStyles.barGroup}>
          <View style={barStyles.barWrapper}>
            <View style={[barStyles.barBg, { backgroundColor: c.muted }]}>
              <View style={[barStyles.barFill, { backgroundColor: item.color, height: `${Math.max(5, (item.value / maxVal) * 100)}%` }]} />
            </View>
          </View>
          <Text style={[barStyles.barValue, { color: c.foreground }]}>{item.value}</Text>
          <Text style={[barStyles.barLabel, { color: c.mutedForeground }]}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

export default function ReportsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { leads, expenses, siteVisits } = useApp();

  const leadsData = [
    { label: "New", value: leads.filter(l => l.stage === "new").length, color: "#2563EB" },
    { label: "Contacted", value: leads.filter(l => l.stage === "contacted").length, color: "#8B5CF6" },
    { label: "Visit", value: leads.filter(l => l.stage === "site_visit").length, color: "#F59E0B" },
    { label: "Negot.", value: leads.filter(l => l.stage === "negotiation").length, color: "#EC4899" },
    { label: "Closed", value: leads.filter(l => l.stage === "closed").length, color: "#10B981" },
  ];

  const expenseData = [
    { label: "Travel", value: expenses.filter(e => e.category === "Travel").reduce((s, e) => s + e.amount, 0), color: "#2563EB" },
    { label: "Meals", value: expenses.filter(e => e.category === "Meals").reduce((s, e) => s + e.amount, 0), color: "#10B981" },
    { label: "Marketing", value: expenses.filter(e => e.category === "Marketing").reduce((s, e) => s + e.amount, 0), color: "#F59E0B" },
    { label: "Office", value: expenses.filter(e => e.category === "Office").reduce((s, e) => s + e.amount, 0), color: "#8B5CF6" },
  ];

  const conversionRate = leads.length > 0 ? Math.round((leads.filter(l => l.stage === "closed").length / leads.length) * 100) : 0;
  const completedVisits = siteVisits.filter(v => v.status === "completed").length;

  return (
    <>
      <Stack.Screen options={{ title: "Reports", headerBackTitle: "Back" }} />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      >
        <View style={styles.kpiRow}>
          <View style={[styles.kpiCard, { backgroundColor: "#2563EB" }]}>
            <Feather name="percent" size={18} color="#FFF" />
            <Text style={styles.kpiValue}>{conversionRate}%</Text>
            <Text style={styles.kpiLabel}>Conversion Rate</Text>
          </View>
          <View style={[styles.kpiCard, { backgroundColor: "#10B981" }]}>
            <Feather name="check-circle" size={18} color="#FFF" />
            <Text style={styles.kpiValue}>{completedVisits}</Text>
            <Text style={styles.kpiLabel}>Visits Done</Text>
          </View>
        </View>

        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.chartTitle, { color: colors.foreground }]}>Lead Pipeline Distribution</Text>
          <BarChart data={leadsData} maxVal={Math.max(...leadsData.map(d => d.value), 1)} colors={colors as unknown as Record<string, string>} />
        </View>

        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.chartTitle, { color: colors.foreground }]}>Expenses by Category</Text>
          <BarChart data={expenseData} maxVal={Math.max(...expenseData.map(d => d.value), 1)} colors={colors as unknown as Record<string, string>} />
        </View>

        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.chartTitle, { color: colors.foreground }]}>Monthly Summary</Text>
          <View style={styles.summaryGrid}>
            {[
              { label: "Total Leads", value: leads.length.toString(), icon: "users" as const, color: "#2563EB" },
              { label: "Total Expenses", value: `Rs ${expenses.reduce((s, e) => s + e.amount, 0).toLocaleString()}`, icon: "credit-card" as const, color: "#EC4899" },
              { label: "Site Visits", value: siteVisits.length.toString(), icon: "map-pin" as const, color: "#F59E0B" },
              { label: "Closed Deals", value: leads.filter(l => l.stage === "closed").length.toString(), icon: "award" as const, color: "#10B981" },
            ].map(item => (
              <View key={item.label} style={[styles.summaryItem, { backgroundColor: item.color + "10" }]}>
                <Feather name={item.icon} size={16} color={item.color} />
                <Text style={[styles.summaryVal, { color: colors.foreground }]}>{item.value}</Text>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  kpiRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 12,
  },
  kpiCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    gap: 4,
  },
  kpiValue: { fontSize: 24, fontFamily: "Inter_700Bold", color: "#FFF" },
  kpiLabel: { fontSize: 12, fontFamily: "Inter_400Regular", color: "#FFFFFFCC" },
  chartCard: {
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  chartTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  summaryItem: {
    width: "47%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    gap: 4,
    flex: 1,
    minWidth: 140,
  },
  summaryVal: { fontSize: 16, fontFamily: "Inter_700Bold" },
  summaryLabel: { fontSize: 11, fontFamily: "Inter_400Regular" },
});

const barStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-around",
    height: 140,
    gap: 8,
  },
  barGroup: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  barWrapper: {
    width: "100%",
    height: 100,
    justifyContent: "flex-end",
  },
  barBg: {
    width: "100%",
    height: "100%",
    borderRadius: 6,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    borderRadius: 6,
  },
  barValue: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  barLabel: {
    fontSize: 9,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
});
