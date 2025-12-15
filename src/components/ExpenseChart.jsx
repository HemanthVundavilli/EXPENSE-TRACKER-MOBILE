import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
} from "react-native";
import { BarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function ExpenseChart({ expenses = [], summary = [] }) {
  const [mode, setMode] = useState("monthly"); // monthly | daily

  /* ---------- MONTHLY DATA ---------- */
  const monthlyData = {
    labels: summary.map((s) => `M${s._id}`),
    datasets: [{ data: summary.map((s) => s.total) }],
  };

  /* ---------- DAILY DATA ---------- */
  const dailyMap = {};
  expenses.forEach((e) => {
    const day = new Date(e.date).toLocaleDateString();
    dailyMap[day] = (dailyMap[day] || 0) + Number(e.amount || 0);
  });

  const dailyData = {
    labels: Object.keys(dailyMap),
    datasets: [{ data: Object.values(dailyMap) }],
  };

  const chartData = mode === "monthly" ? monthlyData : dailyData;
  const hasData = chartData.labels.length > 0;

  return (
    <View>
      {/* TOGGLE */}
      <View style={styles.toggleWrapper}>
        {["monthly", "daily"].map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.toggleBtn,
              mode === type && styles.activeBtn,
            ]}
            onPress={() => setMode(type)}
          >
            <Text
              style={[
                styles.toggleText,
                mode === type && styles.activeText,
              ]}
            >
              {type === "monthly" ? "Monthly" : "Daily"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CHART CARD */}
      <View style={styles.chartCard}>
        {hasData ? (
          <BarChart
            data={chartData}
            width={screenWidth - 64}
            height={260}
            fromZero
            showValuesOnTopOfBars
            chartConfig={{
              backgroundColor: "#ffffff",
              backgroundGradientFrom: "#ffffff",
              backgroundGradientTo: "#ffffff",
              decimalPlaces: 0,
              barPercentage: 0.65,
              color: () =>
                mode === "monthly" ? "#2563EB" : "#16A34A",
              labelColor: () => "#475569",
            }}
            style={styles.chart}
          />
        ) : (
          <Text style={styles.noData}>No data available</Text>
        )}
      </View>
    </View>
  );
}

/* -------------------- STYLES -------------------- */

const styles = StyleSheet.create({
  /* TOGGLE */
  toggleWrapper: {
    flexDirection: "row",
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    padding: 4,
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  toggleBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  activeBtn: {
    backgroundColor: "#2563EB",
  },
  toggleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  activeText: {
    color: "#FFFFFF",
  },

  /* CHART */
  chartCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: "center",
    elevation: 4,
  },
  chart: {
    borderRadius: 12,
  },

  /* EMPTY */
  noData: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 14,
    paddingVertical: 40,
  },
});