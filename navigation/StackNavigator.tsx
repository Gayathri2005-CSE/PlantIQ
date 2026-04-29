import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import i18n from "../translations/translations";
import { useLanguage } from "../context/LanguageContext";

import HomeScreen from "../screens/HomeScreen";
import ResultScreen from "../screens/ResultScreen";
import MyPlantsScreen from "../screens/MyPlantsScreen";
import ScanHistoryScreen from "../screens/HistoryScreen";
import AnalyticsScreen from "../screens/AnalyticsScreen";
import AlertsScreen from "../screens/AlertScreen";
import AboutScreen from "../screens/AboutScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  const { language } = useLanguage();

  return (
    <Stack.Navigator
      key={language} // 🔥 refresh language
      screenOptions={{
        headerStyle: { backgroundColor: "#2e7d32" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "🌿 PlantIQ" }}
      />

      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={() => ({ title: i18n.t("result") })}
      />

      <Stack.Screen
        name="MyPlants"
        component={MyPlantsScreen}
        options={() => ({ title: i18n.t("myPlants") })}
      />

      <Stack.Screen
        name="History"
        component={ScanHistoryScreen}
        options={() => ({ title: i18n.t("history") })}
      />

      <Stack.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={() => ({ title: i18n.t("analytics") })}
      />

      <Stack.Screen
        name="Alerts"
        component={AlertsScreen}
        options={() => ({ title: i18n.t("alerts") })}
      />

      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={() => ({ title: i18n.t("about") })}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={() => ({ title: i18n.t("settings") })}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;