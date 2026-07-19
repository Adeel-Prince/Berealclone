
// For ios User: if you are using ios mobile the use this code for the bottom icons in the bottom bar section.

// import { NativeTabs } from "expo-router/unstable-native-tabs";
// import { Ionicons } from "@expo/vector-icons";

// export default function TabsLayout() {
//   return (
//     <NativeTabs>
//       <NativeTabs.Trigger name="index">
//         <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
//         <NativeTabs.Trigger.Icon sf={"house"} />
//       </NativeTabs.Trigger>

//       <NativeTabs.Trigger name="profile">
//         <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
//         <NativeTabs.Trigger.Icon sf={"person"} />
//       </NativeTabs.Trigger>
//     </NativeTabs>
//   );
// }

// For Android User: if you are using android mobile the use this code for the bottom icons in the bottom bar section.

import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "#8e8e93",
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === "index") {
            return (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={size}
                color={color}
              />
            );
          }

          return (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}