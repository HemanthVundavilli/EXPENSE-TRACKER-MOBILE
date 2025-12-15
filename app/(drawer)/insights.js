import { View, Text, StyleSheet, ScrollView } from "react-native";
import ExpenseChart from "../../src/components/ExpenseChart";

export default function Insights() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Insights</Text>
      <ExpenseChart />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
});