import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActivityItem } from "@/components/ActivityItem";
import { FormModal } from "@/components/FormModal";
import { QuickAction } from "@/components/QuickAction";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const LEAD_FIELDS = [
  { key: "name", label: "Full Name", placeholder: "Enter lead name" },
  { key: "phone", label: "Phone", placeholder: "+91 XXXXX XXXXX", keyboardType: "phone-pad" as const },
  { key: "budget", label: "Budget", placeholder: "e.g. 50L, 1Cr" },
  { key: "source", label: "Source", placeholder: "Website, Referral, Walk-in..." },
  { key: "property", label: "Property", placeholder: "Property name" },
  { key: "assignedTo", label: "Assigned To", placeholder: "Agent name" },
];

export default function DashboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { stats, activities, addLead } = useApp();
  const [showAddLead, setShowAddLead] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const handleAddLead = () => {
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
    setShowAddLead(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPadding + 8, paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 84 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.greeting, { color: colors.mutedForeground }]}>Good Morning</Text>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>GINFRA Dashboard</Text>
          </View>
          <Pressable style={[styles.notifBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="bell" size={20} color={colors.foreground} />
            <View style={[styles.notifDot, { backgroundColor: colors.destructive }]} />
          </Pressable>
        </View>

        <View style={styles.statsGrid}>
          <StatCard title="Total Leads" value={stats.totalLeads} icon="users" iconBg="#2563EB" trend="12%" trendUp />
          <StatCard title="Active Deals" value={stats.activeDeals} icon="briefcase" iconBg="#10B981" trend="8%" trendUp />
        </View>
        <View style={styles.statsGrid}>
          <StatCard title="Site Visits" value={stats.siteVisitsToday} icon="map-pin" iconBg="#F59E0B" trend="2" trendUp />
          <StatCard title="Monthly Exp." value={`${(stats.monthlyExpenses / 1000).toFixed(1)}K`} icon="credit-card" iconBg="#EC4899" trend="5%" trendUp={false} />
        </View>
        <View style={[styles.statsGrid, { maxWidth: "50%" }]}>
          <StatCard title="Present Today" value={`${stats.presentToday}/5`} icon="check-circle" iconBg="#8B5CF6" />
        </View>

        <View style={styles.section}>
          <SectionHeader title="Quick Actions" />
          <View style={styles.quickActions}>
            <QuickAction label="Add Lead" icon="user-plus" color="#2563EB" onPress={() => setShowAddLead(true)} />
            <QuickAction label="Site Visit" icon="map-pin" color="#10B981" onPress={() => router.push("/(tabs)/visits")} />
            <QuickAction label="Expense" icon="credit-card" color="#F59E0B" onPress={() => router.push("/(tabs)/expenses")} />
            <QuickAction label="Attendance" icon="check-square" color="#8B5CF6" onPress={() => router.push("/(tabs)/more")} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Pipeline Overview" action="View All" onAction={() => router.push("/(tabs)/leads")} />
          <View style={[styles.pipelineCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {[
              { stage: "New", count: 2, color: "#2563EB" },
              { stage: "Contacted", count: 2, color: "#8B5CF6" },
              { stage: "Site Visit", count: 2, color: "#F59E0B" },
              { stage: "Negotiation", count: 1, color: "#EC4899" },
              { stage: "Closed", count: 1, color: "#10B981" },
            ].map((item, i) => (
              <View key={item.stage} style={styles.pipelineRow}>
                <View style={styles.pipelineLeft}>
                  <View style={[styles.pipelineDot, { backgroundColor: item.color }]} />
                  <Text style={[styles.pipelineLabel, { color: colors.foreground }]}>{item.stage}</Text>
                </View>
                <View style={styles.pipelineRight}>
                  <View style={[styles.pipelineBar, { backgroundColor: colors.muted }]}>
                    <View style={[styles.pipelineBarFill, { backgroundColor: item.color, width: `${(item.count / 8) * 100}%` }]} />
                  </View>
                  <Text style={[styles.pipelineCount, { color: colors.mutedForeground }]}>{item.count}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Recent Activity" />
          <View>
            {activities.slice(0, 5).map(activity => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </View>
        </View>
      </ScrollView>

      <FormModal
        visible={showAddLead}
        title="Add New Lead"
        fields={LEAD_FIELDS}
        values={formValues}
        onChangeValue={(k, v) => setFormValues(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleAddLead}
        onClose={() => setShowAddLead(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, gap: 16 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  greeting: { fontSize: 13, fontFamily: "Inter_400Regular" },
  headerTitle: { fontSize: 22, fontFamily: "Inter_700Bold", marginTop: 2 },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notifDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  section: { gap: 10 },
  quickActions: {
    flexDirection: "row",
    gap: 10,
  },
  pipelineCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  pipelineRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pipelineLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: 100,
  },
  pipelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pipelineLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  pipelineRight: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginLeft: 12,
  },
  pipelineBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  pipelineBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  pipelineCount: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    width: 20,
    textAlign: "right",
  },
});
