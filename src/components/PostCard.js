import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function PostCard({ post, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>By: {post.authorName || "Unknown"} • {new Date(post.createdAt).toLocaleString()}</Text>
      <Text numberOfLines={3} style={styles.excerpt}>{post.body}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginVertical: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  meta: { fontSize: 12, color: "#666", marginBottom: 8 },
  excerpt: { fontSize: 14, color: "#333" },
});
