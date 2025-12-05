import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createUser, getUserByEmail } from "../services/api";

function simpleHash(str) {
  // NOT secure - for demo only
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return (h >>> 0).toString(16);
}

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password) return Alert.alert("Fill fields");
    if (password !== confirm) return Alert.alert("Passwords do not match");

    const existing = await getUserByEmail(email);
    if (existing) return Alert.alert("Email already registered");

    const uid = `u_${Date.now()}`; // simple uid
    const userObj = {
      uid,
      name,
      email,
      passwordHash: simpleHash(password),
      createdAt: Date.now(),
    };

    await createUser(userObj);
    await AsyncStorage.setItem("currentUser", JSON.stringify({ uid, name, email }));
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <TextInput style={styles.input} placeholder="Full name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <TextInput style={styles.input} placeholder="Confirm password" secureTextEntry value={confirm} onChangeText={setConfirm} />
      <TouchableOpacity style={styles.btn} onPress={handleSignup}><Text style={styles.btnText}>Sign up</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}><Text style={styles.link}>Already have an account? Log in</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 12, borderRadius: 8, marginBottom: 12 },
  btn: { backgroundColor: "#2563EB", padding: 14, borderRadius: 8, alignItems: "center", marginVertical: 10 },
  btnText: { color: "#fff", fontWeight: "700" },
  link: { textAlign: "center", color: "#2563EB", marginTop: 8 }
});
