import React, { useState, useEffect } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createPost } from "../services/api";

export default function CreatePostScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [user, setUser] = useState(null);

  useEffect(()=> {
    AsyncStorage.getItem("currentUser").then(u => { if (u) setUser(JSON.parse(u));});
  }, []);

  const handlePublish = async () => {
    if (!title || !body) return Alert.alert("Please enter title and content");
    const post = {
      title,
      body,
      authorUid: user.uid,
      authorName: user.name,
      createdAt: Date.now(),
    };
    const res = await createPost(post);
    if (res && res.name) {
      Alert.alert("Published");
      navigation.goBack();
    } else {
      Alert.alert("Error publishing post");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Post title" value={title} onChangeText={setTitle} style={styles.titleInput} />
      <TextInput placeholder="Write your post..." value={body} onChangeText={setBody} style={styles.bodyInput} multiline />
      <TouchableOpacity style={styles.btn} onPress={handlePublish}><Text style={styles.btnText}>Publish</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  titleInput: { borderBottomWidth: 1, borderColor: "#e5e7eb", padding: 12, fontSize: 18, marginBottom: 12 },
  bodyInput: { flex: 1, textAlignVertical: "top", borderWidth: 1, borderColor: "#e5e7eb", padding: 12, borderRadius: 8 },
  btn: { backgroundColor: "#2563EB", padding: 14, borderRadius: 8, marginTop: 12, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700" },
});
