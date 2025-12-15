import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from "react-native";
import { getExpenses, deleteExpense, updateExpense } from "../../api";
import ExpenseList from "../ExpenseList";
import ExpenseForm from "../ExpenseForm";

export default function ViewExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null); // 👈 selected expense
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await getExpenses();
      setExpenses(res || []);
    } catch (err) {
      console.log("Error fetching expenses:", err);
      setExpenses([]);
    }
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    fetchExpenses();
  };

  const handleEdit = (expense) => {
    setEditing(expense);
    setShowModal(true);
  };

  const handleUpdate = async (payload) => {
    await updateExpense(editing._id, payload);
    setShowModal(false);
    setEditing(null);
    fetchExpenses();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Expenses</Text>

      <ExpenseList
        expenses={expenses}
        onDelete={handleDelete}
        onEdit={handleEdit}   
      />

      {/* EDIT MODAL */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Edit Expense</Text>

            <ExpenseForm
              editData={editing}
              onUpdate={handleUpdate}
            />

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => {
                setShowModal(false);
                setEditing(null);
              }}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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

  /* MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 16,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  cancelBtn: {
    marginTop: 12,
    alignItems: "center",
  },
  cancelText: {
    color: "#EF4444",
    fontWeight: "600",
    fontSize: 15,
  },
});