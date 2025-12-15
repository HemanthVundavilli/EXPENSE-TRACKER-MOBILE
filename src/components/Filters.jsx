import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function Filters({ setFilter }) {
  const [date, setDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <View style={styles.filterRow}>
      {/* Category Picker */}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={null}
          onValueChange={(value) =>
            setFilter((f) => ({ ...f, category: value }))
          }
        >
          <Picker.Item label="All" value="" />
          <Picker.Item label="Food" value="Food" />
          <Picker.Item label="Travel" value="Travel" />
          <Picker.Item label="Shopping" value="Shopping" />
        </Picker>
      </View>

      {/* Date Filter */}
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
            if (selectedDate) {
              setDate(selectedDate);
              setFilter((f) => ({
                ...f,
                date: selectedDate.toISOString().slice(0, 10),
              }));
            }
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  pickerWrapper: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    marginRight: 10,
    overflow: "hidden",
    backgroundColor: "#ffffff",
  },
  dateButton: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    backgroundColor: "#ffffff",
    justifyContent: "center",
  },
  dateText: {
    fontSize: 14,
    color: "#374151",
  },
});