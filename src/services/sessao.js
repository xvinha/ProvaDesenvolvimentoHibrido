import AsyncStorage from '@react-native-async-storage/async-storage';

// Login simplificado: gera o token da sessao e guarda para as proximas chamadas
export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  await AsyncStorage.setItem('token', token);
  return token;
}

export async function obterToken() {
  return AsyncStorage.getItem('token');
}
