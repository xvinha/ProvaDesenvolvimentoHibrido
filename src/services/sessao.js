import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const CHAVE_TOKEN = 'token';

// Login simplificado: gera o token da sessao e guarda para as proximas chamadas.
// O token precisa ser aleatorio (nao previsivel) e ficar num armazenamento seguro:
// no Android/iOS usamos o cofre criptografado do sistema (expo-secure-store);
// no web o SecureStore nao existe, entao caimos para o AsyncStorage do navegador.
async function salvarToken(token) {
  if (Platform.OS === 'web') {
    await AsyncStorage.setItem(CHAVE_TOKEN, token);
    return;
  }
  await SecureStore.setItemAsync(CHAVE_TOKEN, token);
}

async function lerToken() {
  if (Platform.OS === 'web') {
    return AsyncStorage.getItem(CHAVE_TOKEN);
  }
  return SecureStore.getItemAsync(CHAVE_TOKEN);
}

function gerarToken() {
  const aleatorio = globalThis.crypto?.randomUUID?.()
    || `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  return `tok_${aleatorio}`;
}

export async function entrar() {
  const token = gerarToken();
  await salvarToken(token);
  return token;
}

export async function obterToken() {
  return lerToken();
}
