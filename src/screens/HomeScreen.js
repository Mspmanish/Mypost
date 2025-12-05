import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchPosts } from "../services/api";
import PostCard from "../components/PostCard";

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);

  const load = async () => {
    const p = await fetchPosts();
    setPosts(p);
    const u = await AsyncStorage.getItem("currentUser");
    if (u) setUser(JSON.parse(u));
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", load);
    load();
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Blog</Text>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity onPress={() => navigation.navigate("CreatePost")} style={styles.actionBtn}><Text style={styles.actionText}>+ New</Text></TouchableOpacity>
          <TouchableOpacity onPress={async ()=>{ await AsyncStorage.removeItem("currentUser"); navigation.reset({index:0, routes:[{name:"Login"}]}) }} style={styles.actionBtn}><Text style={styles.actionText}>Logout</Text></TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(i)=>i.id}
        renderItem={({item})=>(
          <PostCard post={item} onPress={()=>navigation.navigate("PostDetail",{ postId: item.id })} />
        )}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={{textAlign:"center", marginTop:40}}>No posts yet. Create one!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  headerRow: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center",marginVertical:50 },
  header: { fontSize: 28, fontWeight: "800" },
  actionBtn: { marginLeft: 10, backgroundColor: "#111827", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  actionText: { color: "#fff", fontWeight: "600" },
});
