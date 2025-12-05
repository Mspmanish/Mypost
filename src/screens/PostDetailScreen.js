import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { fetchPostById } from "../services/api";

export default function PostDetailScreen({ route }) {
  const { postId } = route.params;
  const [post, setPost] = useState(null);

  useEffect(()=> {
    fetchPostById(postId).then(p => setPost(p));
  }, [postId]);

  if (!post) return <View style={{flex:1, justifyContent:"center", alignItems:"center"}}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{padding:16}}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>By {post.authorName || "Unknown"} • {new Date(post.createdAt).toLocaleString()}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 8 },
  meta: { color: "#6b7280", marginBottom: 14 },
  body: { fontSize: 16, lineHeight: 24 },
});
