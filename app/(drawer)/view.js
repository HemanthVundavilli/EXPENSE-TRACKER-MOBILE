import { View, Text, StyleSheet } from "react-native";
import ExpenseList from "../../src/components/ExpenseList";

export default function ViewExpenses() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Expenses</Text>
      <ExpenseList />
    </View>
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