import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUserByEmail } from "../services/api";
import { signInWithGoogle, signOutGoogle } from "../services/authService";
import auth from '@react-native-firebase/auth';
import { WEB_CLIENT_ID } from "../config/firebaseConfig";

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return (h >>> 0).toString(16);
}

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert("Fill fields");
    const user = await getUserByEmail(email);
    if (!user) return Alert.alert("No account with this email");
    if (user.passwordHash !== simpleHash(password)) return Alert.alert("Invalid password");

    await AsyncStorage.setItem("currentUser", JSON.stringify({ uid: user.uid, name: user.name, email: user.email }));
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  // Google login handler
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithGoogle(WEB_CLIENT_ID);
      // result.user contains firebase user
      const u = result.user;
      await AsyncStorage.setItem("currentUser", JSON.stringify({ uid: u.uid, name: u.displayName, email: u.email }));
      navigation.reset({ index: 0, routes: [{ name: "Home" }] });
    } catch (err) {
      console.error(err);
      Alert.alert("Google sign in failed", err.message || String(err));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.btn} onPress={handleLogin}><Text style={styles.btnText}>Log in</Text></TouchableOpacity>

      <Text style={{ textAlign: 'center', marginVertical: 8 }}>OR</Text>

      <TouchableOpacity style={[styles.btn, styles.googleBtn]} onPress={handleGoogleSignIn}>
        <Text style={styles.btnText}>Sign in with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup")}><Text style={styles.link}>Create an account</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 12, borderRadius: 8, marginBottom: 12 },
  btn: { backgroundColor: "#10B981", padding: 14, borderRadius: 8, alignItems: "center", marginVertical: 10 },
  googleBtn: { backgroundColor: "#DB4437" },
  btnText: { color: "#fff", fontWeight: "700" },
  link: { textAlign: "center", color: "#2563EB", marginTop: 8 }
});
