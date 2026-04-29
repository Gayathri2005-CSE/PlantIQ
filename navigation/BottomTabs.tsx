import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import i18n from "../translations/translations";
import { useLanguage } from "../context/LanguageContext";

import HomeScreen from "../screens/HomeScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { language } = useLanguage();

  return (
    <Tab.Navigator
      key={language} // 🔥 refresh UI
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: "#2E7D32" },
        headerTintColor: "#fff",

        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "gray",

        tabBarStyle: {
          height: 60,
          paddingBottom: 5,
        },

        tabBarIcon: ({ color, size }) => {
          let iconName: any;

          if (route.name === "Home") {
            iconName = "home-outline";
          } else if (route.name === "Settings") {
            iconName = "settings-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* 🏠 HOME */}
      <Tab.Screen
        name="Home" // 🔥 CHANGE THIS
        component={HomeScreen}
        options={{
          title: i18n.t("home"),
          tabBarLabel: i18n.t("home"),
        }}
      />

      {/* ⚙️ SETTINGS */}
      <Tab.Screen
        name="Settings" // 🔥 CHANGE THIS
        component={SettingsScreen}
        options={{
          title: i18n.t("settings"),
          tabBarLabel: i18n.t("settings"),
        }}
      />
    </Tab.Navigator>
  );
}