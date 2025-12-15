import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

import CustomDrawer from "./CustomDrawer";

import Dashboard from "../components/Dashboard";
import AddExpense from "../components/screens/AddExpense";
import ViewExpenses from "../components/screens/ViewExpenses";
import Insights from "../components/screens/Insights";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator({ user, setUser }) {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawer {...props} user={user} setUser={setUser} />
      )}
      screenOptions={{
        headerStyle: { backgroundColor: "#2563EB" },
        headerTintColor: "#FFFFFF",
        drawerActiveTintColor: "#2563EB",
        drawerInactiveTintColor: "#374151",
        drawerLabelStyle: { fontSize: 14 },
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        options={{ title: "Dashboard" }}
      >
        {(props) => (
          <Dashboard {...props} user={user} setUser={setUser} />
        )}
      </Drawer.Screen>

      <Drawer.Screen
        name="AddExpense"
        component={AddExpense}
        options={{ title: "Add Expense" }}
      />

      <Drawer.Screen
        name="ViewExpenses"
        component={ViewExpenses}
        options={{ title: "View Expenses" }}
      />
    </Drawer.Navigator>
  );
}