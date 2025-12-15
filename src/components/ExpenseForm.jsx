import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function ExpenseForm({ onAdd, editData, onUpdate }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [date, setDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (editData) {
      setAmount(String(editData.amount));
      setCategory(editData.category);
      setPaymentMode(editData.paymentMode);
      setDate(new Date(editData.date));
      setNotes(editData.notes || "");
    }
  }, [editData]);

  const submit = async () => {
    const payload = {
      amount: parseFloat(amount),
      category,
      paymentMode,
      date: date ? date.toISOString().slice(0, 10) : "",
      notes,
    };

    editData ? await onUpdate(payload) : await onAdd(payload);

    setAmount("");
    setNotes("");
    setDate(null);
  };

  return (
    <View style={styles.form}>
      {/* Amount */}
      <TextInput
        style={styles.input}
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />

      {/* Category */}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={category}
          onValueChange={(value) => setCategory(value)}
        >
          <Picker.Item label="Food" value="Food" />
          <Picker.Item label="Travel" value="Travel" />
          <Picker.Item label="Shopping" value="Shopping" />
        </Picker>
      </View>

      {/* Payment Mode */}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={paymentMode}
          onValueChange={(value) => setPaymentMode(value)}
        >
          <Picker.Item label="Cash" value="Cash" />
          <Picker.Item label="Card" value="Card" />
          <Picker.Item label="UPI" value="UPI" />
        </Picker>
      </View>

      {/* Date */}
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateText}>
          {date ? date.toISOString().slice(0, 10) : "Select Date"}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

      {/* Notes */}
      <TextInput
        style={styles.input}
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
      />

      {/* Submit */}
      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>
          {editData ? "Update Expense" : "Add Expense"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: "100%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
    fontSize: 14,
    backgroundColor: "#ffffff",
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    marginBottom: 14,
    overflow: "hidden",
    backgroundColor: "#ffffff",
  },
  dateButton: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
    backgroundColor: "#ffffff",
  },
  dateText: {
    fontSize: 14,
    color: "#374151",
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "500",
  },
});