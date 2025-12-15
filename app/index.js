// import React, { useState, useEffect } from "react";
// import { View, Text, StyleSheet, Image } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// import Login from "../src/components/Login";
// import Register from "../src/components/Register";
// import Dashboard from "../src/components/Dashboard";

// export default function Index() {
//   const [user, setUser] = useState(null);
//   const [showRegister, setShowRegister] = useState(false);

//   useEffect(() => {
//     const loadUser = async () => {
//       const storedUser = await AsyncStorage.getItem("user");
//       if (storedUser) setUser(JSON.parse(storedUser));
//     };
//     loadUser();
//   }, []);

//   if (!user) {
//     return (
//       <View style={styles.authLayout}>
//         <View style={styles.formContainer}>
//           <Text style={styles.title}>Expense Tracker</Text>

//           {showRegister ? (
//             <>
//               <Register onRegistered={() => setShowRegister(false)} />
//               <Text style={styles.switchText} onPress={() => setShowRegister(false)}>
//                 Login
//               </Text>
//             </>
//           ) : (
//             <>
//               <Login setUser={setUser} />
//               <Text style={styles.switchText} onPress={() => setShowRegister(true)}>
//                 Register
//               </Text>
//             </>
//           )}
//         </View>

//         <Image source={require("../assets/img.png")} style={styles.image} />
//       </View>
//     );
//   }

//   return <Dashboard user={user} setUser={setUser} />;
// }

// const styles = StyleSheet.create({
//   authLayout: { flex: 1, justifyContent: "center" },
//   formContainer: { margin: 16, padding: 24, backgroundColor: "#fff" },
//   title: { fontSize: 24, textAlign: "center" },
//   switchText: { textAlign: "center", marginTop: 16, color: "#2563eb" },
//   image: { width: 250, height: 200, alignSelf: "center", marginTop: 20 },
// });

import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/(drawer)/add" />;
}
