import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getMonthlySummary,
} from "../api";

import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import ExpenseChart from "./ExpenseChart";
import Filters from "./Filters";

export default function Dashboard({ user, setUser }) {
  // 🔐 SAFETY GUARD — prevents crash
  if (!user) {
    return null; // or loader
  }

  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState({ category: "", date: "" });
  const [dark, setDark] = useState(false);

  /* -------------------- DATA -------------------- */
  const fetchData = async () => {
    try {
      const res = await getExpenses();
      setExpenses(res);
    } catch (err) {
      console.log("Fetch expenses error:", err);
    }
  };

  const fetchSummary = async () => {
    try {
      const year = new Date().getFullYear();
      const res = await getMonthlySummary(year);
      setSummary(res);
    } catch (err) {
      console.log("Fetch summary error:", err);
    }
  };

  useEffect(() => {
    if (!user?.token) return;
    fetchData();
    fetchSummary();
  }, [user]);

  /* -------------------- ACTIONS -------------------- */
  const handleAdd = async (payload) => {
    await createExpense(payload);
    fetchData();
    fetchSummary();
  };

  const handleUpdate = async (payload) => {
    await updateExpense(editing._id, payload);
    setEditing(null);
    fetchData();
    fetchSummary();
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    fetchData();
    fetchSummary();
  };

  const logout = async () => {
    await AsyncStorage.removeItem("user");
    setUser(null);
  };

  /* -------------------- FILTER -------------------- */
  const filteredExpenses = expenses.filter((e) => {
    return (
      (!filter.category || e.category === filter.category) &&
      (!filter.date || e.date.startsWith(filter.date))
    );
  });

  const totalAmount = expenses.reduce(
    (sum, e) => sum + Number(e.amount || 0),
    0
  );

  /* -------------------- UI -------------------- */
  return (
    <ScrollView
      style={dark ? styles.containerDark : styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}

      {/* SUMMARY */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Total Expenses</Text>
        <Text style={styles.summaryAmount}>₹{totalAmount}</Text>
      </View>


      
      {/* INSIGHTS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Insights</Text>
        <ExpenseChart expenses={expenses} summary={summary} />
      </View>
    </ScrollView>
  );
}

/* -------------------- STYLES -------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,
  },

  containerDark: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  greeting: {
    fontSize: 14,
    color: "#64748B",
  },

  username: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },

  logout: {
    fontSize: 14,
    color: "#EF4444",
    fontWeight: "600",
  },

  summaryCard: {
    backgroundColor: "#2563EB",
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },

  summaryLabel: {
    fontSize: 14,
    color: "#DBEAFE",
    marginBottom: 6,
  },

  summaryAmount: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F172A",
    marginBottom: 12,
  },
});