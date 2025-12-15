import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { getExpenses, getMonthlySummary } from "../../api";
import ExpenseChart from "../ExpenseChart";

export default function Insights() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const exp = await getExpenses();
    const year = new Date().getFullYear();
    const sum = await getMonthlySummary(year);

    setExpenses(exp || []);
    setSummary(sum || []);
  };

  const totalAmount = expenses.reduce(
    (sum, e) => sum + Number(e.amount || 0),
    0
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* HERO SUMMARY */}
      <View style={styles.heroCard}>
        <Text style={styles.heroLabel}>Total Spent</Text>
        <Text style={styles.heroAmount}>₹{totalAmount}</Text>

        <View style={styles.heroFooter}>
          <Text style={styles.heroSub}>
            This year’s expenses overview
          </Text>
        </View>
      </View>

      {/* CHART SECTION */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Spending Overview</Text>
          <Text style={styles.sectionSub}>
            Monthly & daily trends
          </Text>
        </View>

        <View style={styles.chartCard}>
          <ExpenseChart expenses={expenses} summary={summary} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  /* ROOT */
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },

  /* HERO CARD */
  heroCard: {
    backgroundColor: "#2563EB",
    borderRadius: 22,
    padding: 26,
    marginBottom: 28,
    elevation: 8,
  },
  heroLabel: {
    fontSize: 14,
    color: "#DBEAFE",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  heroAmount: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  heroFooter: {
    marginTop: 10,
  },
  heroSub: {
    fontSize: 12,
    color: "#BFDBFE",
  },

  /* SECTION */
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },
  sectionSub: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },

  /* CHART CARD */
  chartCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    elevation: 4,
  },
});