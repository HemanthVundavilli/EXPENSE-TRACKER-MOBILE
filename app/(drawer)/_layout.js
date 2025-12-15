import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: "#2563EB" },
        headerTintColor: "#ffffff",
        drawerActiveTintColor: "#2563EB",
      }}
    >
      <Drawer.Screen name="add" options={{ title: "Add Expense" }} />
      <Drawer.Screen name="view" options={{ title: "View Expenses" }} />
      <Drawer.Screen name="insights" options={{ title: "Insights" }} />
    </Drawer>
  );
}