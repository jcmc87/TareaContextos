import { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useAuth, Role } from '../context/AuthContext';
import CustomButton from '../components/CustomButtom';
import CustomInput from '../components/CustomInput';

export default function LoginScreen() {
  const [role, setRole] = useState('');
  const { login } = useAuth();

  const handleLogin = () => {
    if (role !== 'admin' && role !== 'common') {
      Alert.alert('Rol inválido', 'Escribe "admin" o "common"');
      return;
    }
    login(role as Role);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>

      <CustomInput
        placeholder='Escribe tu rol: admin o common'
        value={role}
        onChange={setRole}
      />

      <CustomButton title="Ingresar" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});