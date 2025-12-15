import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CustomDrawer(props) {
  const { user, setUser } = props;

  const logout = async () => {
    await AsyncStorage.removeItem("user");
    setUser(null);
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.name}>{user?.name || "User"}</Text>
        <Text style={styles.sub}>Expense Tracker</Text>
      </View>

      {/* MENU ITEMS */}
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.menu}
      >
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    padding: 20,
    backgroundColor: "#2563EB",
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  sub: {
    fontSize: 12,
    color: "#DBEAFE",
    marginTop: 4,
  },

  menu: {
    paddingTop: 8,
  },

  logoutBtn: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  logoutText: {
    color: "#EF4444",
    fontWeight: "600",
    fontSize: 15,
  },
});