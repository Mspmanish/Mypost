// App.js (top-level)
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import HomeScreen from "./src/screens/HomeScreen";
import CreatePostScreen from "./src/screens/CreatePostScreen";
import PostDetailScreen from "./src/screens/PostDetailScreen";

import { configureGoogleSignIn } from "./src/services/authService";
import { WEB_CLIENT_ID } from "./src/config/firebaseConfig";

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    configureGoogleSignIn(WEB_CLIENT_ID);
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CreatePost" component={CreatePostScreen} options={{ title: "New Post" }} />
        <Stack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: "Post" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
























// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";

// import LoginScreen from "./src/screens/LoginScreen";
// import SignupScreen from "./src/screens/SignupScreen";
// import HomeScreen from "./src/screens/HomeScreen";
// import CreatePostScreen from "./src/screens/CreatePostScreen";
// import PostDetailScreen from "./src/screens/PostDetailScreen";

// const Stack = createNativeStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Login">
//         <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
//         <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
//         <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
//         <Stack.Screen name="CreatePost" component={CreatePostScreen} options={{ title: "New Post" }} />
//         <Stack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: "Post" }} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
