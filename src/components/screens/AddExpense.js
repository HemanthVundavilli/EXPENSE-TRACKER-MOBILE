import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { createExpense } from "../../api";
import ExpenseForm from "../ExpenseForm";

export default function AddExpense() {
  const handleAdd = async (payload) => {
    try {
      await createExpense(payload);
      Alert.alert("Success", "Expense added successfully");
    } catch (err) {
      console.log("Add expense error:", err);
      Alert.alert("Error", "Failed to add expense");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Expense</Text>

      <ExpenseForm onAdd={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F8FAFC",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
});