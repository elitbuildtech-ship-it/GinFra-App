import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  budget: string;
  source: string;
  stage: "new" | "contacted" | "site_visit" | "negotiation" | "closed";
  assignedTo: string;
  createdAt: string;
  property: string;
}

export interface SiteVisit {
  id: string;
  leadName: string;
  property: string;
  date: string;
  time: string;
  status: "scheduled" | "completed" | "cancelled";
  notes: string;
  assignedTo: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  status: "pending" | "approved" | "rejected";
  submittedBy: string;
  receipt: string;
}

export interface AttendanceRecord {
  id: string;
  name: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "present" | "absent" | "half_day" | "leave";
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  location: string;
  status: "in_stock" | "low_stock" | "out_of_stock";
  lastUpdated: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  type: "buyer" | "seller" | "investor" | "tenant";
  status: "active" | "inactive";
  totalDeals: number;
  lastContact: string;
}

export interface Activity {
  id: string;
  type: "lead" | "visit" | "expense" | "attendance" | "deal";
  message: string;
  timestamp: string;
  icon: string;
}

interface AppState {
  leads: Lead[];
  siteVisits: SiteVisit[];
  expenses: Expense[];
  attendance: AttendanceRecord[];
  inventory: InventoryItem[];
  clients: Client[];
  activities: Activity[];
  addLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
  updateLeadStage: (id: string, stage: Lead["stage"]) => void;
  addSiteVisit: (visit: Omit<SiteVisit, "id">) => void;
  addExpense: (expense: Omit<Expense, "id">) => void;
  updateExpenseStatus: (id: string, status: Expense["status"]) => void;
  addAttendance: (record: Omit<AttendanceRecord, "id">) => void;
  addInventoryItem: (item: Omit<InventoryItem, "id">) => void;
  addClient: (client: Omit<Client, "id">) => void;
  stats: {
    totalLeads: number;
    activeDeals: number;
    siteVisitsToday: number;
    monthlyExpenses: number;
    presentToday: number;
  };
}

const AppContext = createContext<AppState | null>(null);

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

const INITIAL_LEADS: Lead[] = [
  { id: "l1", name: "Rajesh Kumar", phone: "+91 98765 43210", budget: "45L", source: "Website", stage: "new", assignedTo: "Amit S.", createdAt: "2026-04-14", property: "Green Valley Phase 2" },
  { id: "l2", name: "Priya Sharma", phone: "+91 87654 32109", budget: "72L", source: "Referral", stage: "contacted", assignedTo: "Sneha P.", createdAt: "2026-04-13", property: "Skyline Towers" },
  { id: "l3", name: "Arun Mehta", phone: "+91 76543 21098", budget: "1.2Cr", source: "Walk-in", stage: "site_visit", assignedTo: "Amit S.", createdAt: "2026-04-12", property: "Royal Enclave" },
  { id: "l4", name: "Sunita Patel", phone: "+91 65432 10987", budget: "58L", source: "MagicBricks", stage: "negotiation", assignedTo: "Rahul K.", createdAt: "2026-04-10", property: "Park Heights" },
  { id: "l5", name: "Vikram Singh", phone: "+91 54321 09876", budget: "95L", source: "99Acres", stage: "closed", assignedTo: "Sneha P.", createdAt: "2026-04-08", property: "Metro View Residency" },
  { id: "l6", name: "Neha Gupta", phone: "+91 43210 98765", budget: "35L", source: "Facebook", stage: "new", assignedTo: "Rahul K.", createdAt: "2026-04-15", property: "Green Valley Phase 2" },
  { id: "l7", name: "Deepak Joshi", phone: "+91 32109 87654", budget: "1.5Cr", source: "LinkedIn", stage: "contacted", assignedTo: "Amit S.", createdAt: "2026-04-14", property: "Royal Enclave" },
  { id: "l8", name: "Kavita Reddy", phone: "+91 21098 76543", budget: "68L", source: "Referral", stage: "site_visit", assignedTo: "Sneha P.", createdAt: "2026-04-11", property: "Skyline Towers" },
];

const INITIAL_SITE_VISITS: SiteVisit[] = [
  { id: "sv1", leadName: "Arun Mehta", property: "Royal Enclave", date: "2026-04-15", time: "10:00 AM", status: "scheduled", notes: "Interested in 3BHK", assignedTo: "Amit S." },
  { id: "sv2", leadName: "Kavita Reddy", property: "Skyline Towers", date: "2026-04-15", time: "2:00 PM", status: "scheduled", notes: "Budget flexible", assignedTo: "Sneha P." },
  { id: "sv3", leadName: "Sunita Patel", property: "Park Heights", date: "2026-04-14", time: "11:00 AM", status: "completed", notes: "Liked the amenities", assignedTo: "Rahul K." },
  { id: "sv4", leadName: "Priya Sharma", property: "Skyline Towers", date: "2026-04-13", time: "3:00 PM", status: "completed", notes: "Wants east-facing", assignedTo: "Sneha P." },
];

const INITIAL_EXPENSES: Expense[] = [
  { id: "e1", title: "Site Visit Transport", amount: 2500, category: "Travel", date: "2026-04-15", status: "pending", submittedBy: "Amit S.", receipt: "" },
  { id: "e2", title: "Client Lunch Meeting", amount: 3200, category: "Meals", date: "2026-04-14", status: "approved", submittedBy: "Sneha P.", receipt: "" },
  { id: "e3", title: "Marketing Flyers Print", amount: 8500, category: "Marketing", date: "2026-04-13", status: "approved", submittedBy: "Rahul K.", receipt: "" },
  { id: "e4", title: "Office Supplies", amount: 1800, category: "Office", date: "2026-04-12", status: "rejected", submittedBy: "Amit S.", receipt: "" },
  { id: "e5", title: "Property Photography", amount: 15000, category: "Marketing", date: "2026-04-11", status: "approved", submittedBy: "Sneha P.", receipt: "" },
];

const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: "a1", name: "Amit S.", date: "2026-04-15", checkIn: "9:00 AM", checkOut: "6:00 PM", status: "present" },
  { id: "a2", name: "Sneha P.", date: "2026-04-15", checkIn: "9:15 AM", checkOut: "6:30 PM", status: "present" },
  { id: "a3", name: "Rahul K.", date: "2026-04-15", checkIn: "10:00 AM", checkOut: "3:00 PM", status: "half_day" },
  { id: "a4", name: "Pooja M.", date: "2026-04-15", checkIn: "-", checkOut: "-", status: "leave" },
  { id: "a5", name: "Vikas T.", date: "2026-04-15", checkIn: "9:05 AM", checkOut: "6:15 PM", status: "present" },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: "i1", name: "Cement Bags", category: "Building Material", quantity: 250, unit: "bags", location: "Green Valley Site", status: "in_stock", lastUpdated: "2026-04-15" },
  { id: "i2", name: "Steel Bars (TMT)", category: "Building Material", quantity: 15, unit: "tons", location: "Royal Enclave Site", status: "low_stock", lastUpdated: "2026-04-14" },
  { id: "i3", name: "Bricks", category: "Building Material", quantity: 5000, unit: "pieces", location: "Green Valley Site", status: "in_stock", lastUpdated: "2026-04-13" },
  { id: "i4", name: "Paint (White)", category: "Finishing", quantity: 0, unit: "buckets", location: "Park Heights Site", status: "out_of_stock", lastUpdated: "2026-04-12" },
  { id: "i5", name: "Electrical Wiring", category: "Electrical", quantity: 500, unit: "meters", location: "Skyline Towers", status: "in_stock", lastUpdated: "2026-04-14" },
  { id: "i6", name: "Plumbing Pipes", category: "Plumbing", quantity: 80, unit: "pieces", location: "Royal Enclave Site", status: "low_stock", lastUpdated: "2026-04-13" },
];

const INITIAL_CLIENTS: Client[] = [
  { id: "c1", name: "Vikram Singh", email: "vikram@email.com", phone: "+91 54321 09876", company: "Singh Enterprises", type: "buyer", status: "active", totalDeals: 2, lastContact: "2026-04-15" },
  { id: "c2", name: "Meera Iyer", email: "meera@email.com", phone: "+91 98712 34567", company: "Iyer Properties", type: "investor", status: "active", totalDeals: 5, lastContact: "2026-04-14" },
  { id: "c3", name: "Sanjay Kapoor", email: "sanjay@email.com", phone: "+91 87612 45678", company: "Kapoor Holdings", type: "seller", status: "active", totalDeals: 3, lastContact: "2026-04-13" },
  { id: "c4", name: "Anita Desai", email: "anita@email.com", phone: "+91 76512 34567", company: "-", type: "tenant", status: "inactive", totalDeals: 1, lastContact: "2026-04-10" },
];

const INITIAL_ACTIVITIES: Activity[] = [
  { id: "ac1", type: "lead", message: "Neha Gupta added as new lead", timestamp: "2 min ago", icon: "user-plus" },
  { id: "ac2", type: "expense", message: "Transport expense approved - Rs 2,500", timestamp: "15 min ago", icon: "check-circle" },
  { id: "ac3", type: "visit", message: "Site visit scheduled with Arun Mehta", timestamp: "1 hr ago", icon: "map-pin" },
  { id: "ac4", type: "deal", message: "Vikram Singh deal closed - Rs 95L", timestamp: "3 hrs ago", icon: "award" },
  { id: "ac5", type: "attendance", message: "Rahul K. checked in late at 10:00 AM", timestamp: "5 hrs ago", icon: "clock" },
  { id: "ac6", type: "lead", message: "Deepak Joshi moved to Contacted stage", timestamp: "Yesterday", icon: "trending-up" },
  { id: "ac7", type: "expense", message: "Marketing flyers expense - Rs 8,500", timestamp: "Yesterday", icon: "file-text" },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>(INITIAL_SITE_VISITS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const stored = await AsyncStorage.getItem("ginfra_data");
      if (stored) {
        const data = JSON.parse(stored);
        if (data.leads) setLeads(data.leads);
        if (data.siteVisits) setSiteVisits(data.siteVisits);
        if (data.expenses) setExpenses(data.expenses);
        if (data.attendance) setAttendance(data.attendance);
        if (data.inventory) setInventory(data.inventory);
        if (data.clients) setClients(data.clients);
        if (data.activities) setActivities(data.activities);
      }
    } catch {}
  };

  const saveData = useCallback(async (data: Record<string, unknown>) => {
    try {
      await AsyncStorage.setItem("ginfra_data", JSON.stringify(data));
    } catch {}
  }, []);

  const addActivity = useCallback((type: Activity["type"], message: string, icon: string) => {
    const newActivity: Activity = {
      id: generateId(),
      type,
      message,
      timestamp: "Just now",
      icon,
    };
    setActivities(prev => {
      const updated = [newActivity, ...prev];
      return updated;
    });
  }, []);

  const addLead = useCallback((lead: Omit<Lead, "id" | "createdAt">) => {
    const newLead: Lead = { ...lead, id: generateId(), createdAt: new Date().toISOString().split("T")[0] };
    setLeads(prev => {
      const updated = [newLead, ...prev];
      saveData({ leads: updated, siteVisits, expenses, attendance, inventory, clients, activities });
      return updated;
    });
    addActivity("lead", `${lead.name} added as new lead`, "user-plus");
  }, [siteVisits, expenses, attendance, inventory, clients, activities, saveData, addActivity]);

  const updateLeadStage = useCallback((id: string, stage: Lead["stage"]) => {
    setLeads(prev => {
      const updated = prev.map(l => l.id === id ? { ...l, stage } : l);
      saveData({ leads: updated, siteVisits, expenses, attendance, inventory, clients, activities });
      return updated;
    });
  }, [siteVisits, expenses, attendance, inventory, clients, activities, saveData]);

  const addSiteVisit = useCallback((visit: Omit<SiteVisit, "id">) => {
    const newVisit: SiteVisit = { ...visit, id: generateId() };
    setSiteVisits(prev => {
      const updated = [newVisit, ...prev];
      saveData({ leads, siteVisits: updated, expenses, attendance, inventory, clients, activities });
      return updated;
    });
    addActivity("visit", `Site visit scheduled with ${visit.leadName}`, "map-pin");
  }, [leads, expenses, attendance, inventory, clients, activities, saveData, addActivity]);

  const addExpense = useCallback((expense: Omit<Expense, "id">) => {
    const newExpense: Expense = { ...expense, id: generateId() };
    setExpenses(prev => {
      const updated = [newExpense, ...prev];
      saveData({ leads, siteVisits, expenses: updated, attendance, inventory, clients, activities });
      return updated;
    });
    addActivity("expense", `${expense.title} - Rs ${expense.amount.toLocaleString()}`, "file-text");
  }, [leads, siteVisits, attendance, inventory, clients, activities, saveData, addActivity]);

  const updateExpenseStatus = useCallback((id: string, status: Expense["status"]) => {
    setExpenses(prev => {
      const updated = prev.map(e => e.id === id ? { ...e, status } : e);
      saveData({ leads, siteVisits, expenses: updated, attendance, inventory, clients, activities });
      return updated;
    });
  }, [leads, siteVisits, attendance, inventory, clients, activities, saveData]);

  const addAttendance = useCallback((record: Omit<AttendanceRecord, "id">) => {
    const newRecord: AttendanceRecord = { ...record, id: generateId() };
    setAttendance(prev => {
      const updated = [newRecord, ...prev];
      saveData({ leads, siteVisits, expenses, attendance: updated, inventory, clients, activities });
      return updated;
    });
    addActivity("attendance", `${record.name} marked ${record.status}`, "clock");
  }, [leads, siteVisits, expenses, inventory, clients, activities, saveData, addActivity]);

  const addInventoryItem = useCallback((item: Omit<InventoryItem, "id">) => {
    const newItem: InventoryItem = { ...item, id: generateId() };
    setInventory(prev => {
      const updated = [newItem, ...prev];
      saveData({ leads, siteVisits, expenses, attendance, inventory: updated, clients, activities });
      return updated;
    });
  }, [leads, siteVisits, expenses, attendance, clients, activities, saveData]);

  const addClient = useCallback((client: Omit<Client, "id">) => {
    const newClient: Client = { ...client, id: generateId() };
    setClients(prev => {
      const updated = [newClient, ...prev];
      saveData({ leads, siteVisits, expenses, attendance, inventory, clients: updated, activities });
      return updated;
    });
    addActivity("deal", `${client.name} added as new client`, "user-plus");
  }, [leads, siteVisits, expenses, attendance, inventory, activities, saveData, addActivity]);

  const stats = {
    totalLeads: leads.length,
    activeDeals: leads.filter(l => l.stage === "negotiation" || l.stage === "site_visit").length,
    siteVisitsToday: siteVisits.filter(v => v.date === "2026-04-15").length,
    monthlyExpenses: expenses.filter(e => e.status === "approved").reduce((sum, e) => sum + e.amount, 0),
    presentToday: attendance.filter(a => a.status === "present").length,
  };

  return (
    <AppContext.Provider value={{
      leads, siteVisits, expenses, attendance, inventory, clients, activities,
      addLead, updateLeadStage, addSiteVisit, addExpense, updateExpenseStatus,
      addAttendance, addInventoryItem, addClient, stats,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
