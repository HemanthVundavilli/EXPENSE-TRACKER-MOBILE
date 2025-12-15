import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ExpenseList({
  expenses = [],
  onDelete,
  onEdit,
}) {
  if (!expenses || expenses.length === 0) {
    return (
      <Text style={styles.emptyText}>No expenses found</Text>
    );
  }

  return (
    <FlatList
      data={expenses}
      keyExtractor={(item) => item._id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          {/* TOP ROW */}
          <View style={styles.topRow}>
            <Text style={styles.amount}>₹{item.amount}</Text>
            <Text style={styles.category}>{item.category}</Text>
          </View>

          {/* META */}
          <View style={styles.metaRow}>
            <Text style={styles.date}>
              {new Date(item.date).toLocaleDateString()}
            </Text>
            {item.notes ? (
              <Text style={styles.notes} numberOfLines={1}>
                {item.notes}
              </Text>
            ) : null}
          </View>

          {/* ACTIONS */}
          <View style={styles.actions}>
            {onEdit && (
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => onEdit(item)}
              >
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
            )}

            {onDelete && (
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => onDelete(item._id)}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    />
  );
}

/* -------------------- STYLES -------------------- */

const styles = StyleSheet.create({
  emptyText: {
    textAlign: "center",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 24,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },

  /* TOP */
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  amount: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  category: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2563EB",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  /* META */
  metaRow: {
    marginBottom: 10,
  },
  date: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 2,
  },
  notes: {
    fontSize: 13,
    color: "#374151",
  },

  /* ACTIONS */
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    paddingTop: 10,
  },
  editBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#E0E7FF",
    marginRight: 10,
  },
  editText: {
    color: "#1D4ED8",
    fontSize: 13,
    fontWeight: "600",
  },
  deleteBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#FEE2E2",
  },
  deleteText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "600",
  },
});