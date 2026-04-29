import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import { LanguageProvider } from "./context/LanguageContext";
import i18n from "./translations/translations";

/* Screens */
import SplashScreen from "./screens/SplashScreen";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import HomeScreen from "./screens/HomeScreen";
import SettingsScreen from "./screens/SettingsScreen";
import MyPlantsScreen from "./screens/MyPlantsScreen";
import HistoryScreen from "./screens/HistoryScreen";
import AnalyticsScreen from "./screens/AnalyticsScreen";
import AlertScreen from "./screens/AlertScreen";
import EditProfileScreen from "./screens/EditProfileScreen";
import AboutScreen from "./screens/AboutScreen";
import ResultScreen from "./screens/ResultScreen";
import ScanPlantScreen from "./screens/ScanPlantScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

//////////////////////////////////////////////////////
// 🔥 BOTTOM TABS (HEADER REMOVED HERE)
//////////////////////////////////////////////////////
function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // ✅ REMOVE TOP "HOME"

        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "gray",

        tabBarStyle: {
          height: 60,
          paddingBottom: 5,
        },

        tabBarIcon: ({ color, size }) => {
          let iconName: any = "";

          if (route.name === "Home") iconName = "home";
          else if (route.name === "Settings") iconName = "settings";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: i18n.t("home") }}
      />

      {/* SETTINGS */}
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: i18n.t("settings") }}
      />
    </Tab.Navigator>
  );
}

//////////////////////////////////////////////////////
// 🔥 MAIN STACK
//////////////////////////////////////////////////////
function MainApp() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">

        {/* AUTH */}
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />

        {/* MAIN APP */}
        <Stack.Screen name="HomeTabs" component={HomeTabs} options={{ headerShown: false }} />

        {/* FEATURES */}
        <Stack.Screen name="MyPlants" component={MyPlantsScreen} options={{ title: i18n.t("myPlants") }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: i18n.t("history") }} />
        <Stack.Screen name="Analytics" component={AnalyticsScreen} options={{ title: i18n.t("analytics") }} />
        <Stack.Screen name="Alerts" component={AlertScreen} options={{ title: i18n.t("alerts") }} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: i18n.t("editProfile") }} />
        <Stack.Screen name="About" component={AboutScreen} options={{ title: i18n.t("about") }} />
        <Stack.Screen name="Result" component={ResultScreen} options={{ title: i18n.t("result") }} />

        {/* 🌿 SCAN */}
        <Stack.Screen
          name="ScanPlant"
          component={ScanPlantScreen}
          options={{ title: "🌿 Scan Plant" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

//////////////////////////////////////////////////////
// 🔥 ROOT APP
//////////////////////////////////////////////////////
export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}