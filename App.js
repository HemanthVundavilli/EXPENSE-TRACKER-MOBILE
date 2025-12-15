import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";

import Login from "./src/components/Login";
import Register from "./src/components/Register";
import DrawerNavigator from "./src/navigation/DrawerNavigator";

export default function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load user from AsyncStorage
  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  if (loading) {
    return null; // or splash loader
  }

  // NOT logged in → Login / Register
  if (!user) {
    return (
      <View style={styles.authLayout}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Expense Tracker</Text>

          {showRegister ? (
            <>
              <Register onRegistered={() => setShowRegister(false)} />
              <Text style={styles.switchText}>
                Already have an account?{" "}
                <Text
                  style={styles.link}
                  onPress={() => setShowRegister(false)}
                >
                  Login
                </Text>
              </Text>
            </>
          ) : (
            <>
              <Login setUser={setUser} />
              <Text style={styles.switchText}>
                Don’t have an account?{" "}
                <Text
                  style={styles.link}
                  onPress={() => setShowRegister(true)}
                >
                  Register
                </Text>
              </Text>
            </>
          )}
        </View>

        <Image
          source={require("./assets/img.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    );
  }

  // ✅ LOGGED IN → DRAWER (WRAPPED IN NavigationContainer)
  return (
    <NavigationContainer>
      <DrawerNavigator user={user} setUser={setUser} />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  authLayout: {
    flex: 1,
    backgroundColor: "#f1f3f6",
    justifyContent: "center",
    padding: 16,
  },
  formContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
  switchText: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 14,
  },
  link: {
    color: "#2563eb",
    fontWeight: "500",
  },
  image: {
    width: 250,
    height: 200,
    alignSelf: "center",
  },
});