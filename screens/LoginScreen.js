import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import AppButton from '../components/AppButton';
import { mockUsers } from '../data/mockUsers';
import { colors } from '../components/Theme';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('serveur1');
  const [password, setPassword] = useState('serveur123');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const user = mockUsers.find((u) => u.username === username && u.password === password);
    if (!user) {
      setError('Identifiants invalides');
      return;
    }
    setError('');
    const routes = { serveur: 'Serveur', cuisine: 'Cuisine', bar: 'Bar', caisse: 'Caisse' };
    navigation.navigate(routes[user.role]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vague d'Or Pro</Text>
      <TextInput placeholder="Username" placeholderTextColor={colors.textMuted} style={styles.input} value={username} onChangeText={setUsername} />
      <TextInput placeholder="Password" placeholderTextColor={colors.textMuted} secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
      {!!error && <Text style={styles.error}>{error}</Text>}
      <AppButton label="Connexion" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: colors.background },
  title: { color: colors.gold, fontSize: 30, fontWeight: '800', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: colors.surface, color: colors.textPrimary, borderRadius: 12, padding: 12, marginBottom: 12 },
  error: { color: '#ff6b6b', marginBottom: 8 }
});
