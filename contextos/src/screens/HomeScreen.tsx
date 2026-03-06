import { View, Text, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import CustomButton from "../components/CustomButtom";

export default function HomeScreen() {
  const { role, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text>Rol activo: {role}</Text>
      {role === 'common' && <Text> No tienes acceso a Settings</Text>}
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