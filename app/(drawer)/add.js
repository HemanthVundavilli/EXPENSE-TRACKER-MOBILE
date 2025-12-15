import { View, Text, StyleSheet } from "react-native";
import ExpenseForm from "../../src/components/ExpenseForm";

export default function AddExpense() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Expense</Text>
      <ExpenseForm />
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