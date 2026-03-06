import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { useAuth } from "../context/AuthContext";

export type AdminTabsParamList = {
  Home: undefined;
  Settings: undefined;
};

export type CommonTabsParamList = {
  Home: undefined;
};

const AdminTab  = createBottomTabNavigator<AdminTabsParamList>();
const CommonTab = createBottomTabNavigator<CommonTabsParamList>();

// Admin ve Home y Settings, abre directo en Settings
function AdminTabs() {
  return (
    <AdminTab.Navigator initialRouteName="Settings">
      <AdminTab.Screen name="Home"     component={HomeScreen} />
      <AdminTab.Screen name="Settings" component={SettingsScreen} />
    </AdminTab.Navigator>
  );
}

// Common solo ve Home, Settings no existe en este navigator
function CommonTabs() {
  return (
    <CommonTab.Navigator initialRouteName="Home">
      <CommonTab.Screen name="Home" component={HomeScreen} />
    </CommonTab.Navigator>
  );
}

export default function TabsNavigator() {
  const { role } = useAuth();
  return role === "admin" ? <AdminTabs /> : <CommonTabs />;
}