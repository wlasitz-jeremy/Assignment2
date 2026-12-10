import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
// Tab bar functionality
export default function TabBarLayout() {
  return (
    // Create the Tab bar screen
    <Tabs
      // Returns to the prevoius page in the navigation stack
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 78.5,
          width: "80%",
          backgroundColor: "#E2E1F4",
          borderWidth: 1,
          marginBottom: 40,
          marginLeft: "10%",
          borderRadius: 10,
          flexDirection: "row",
          alignItems: "center",
          borderColor: "#000000",
        },
      }}
    >
      {/* Goes to the Main Page of the app */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
      {/* Card Scanner Tab */}
      <Tabs.Screen
        name="cardScanner"
        options={{
          tabBarStyle: {
            display: "none",
          },
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "camera" : "camera-outline"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
      {/* Universal Search Tab */}
      <Tabs.Screen
        name="universalSearch"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "search" : "search-outline"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
      {/* Collections Tab */}
      <Tabs.Screen
        name="collections"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "book" : "book-outline"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
