import { View, Text, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import CustomButton from "../components/CustomButtom";

export default function SettingsScreen() {
  const { logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estas en Settings</Text>
      <Text>Sección exclusiva para administradores</Text>
      <CustomButton title="Cerrar sesión" onPress={logout} variant="danger" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});