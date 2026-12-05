import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import { API_URL } from '@/constants/api';

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function mensagemDeErro(erro: unknown): string {
  if (axios.isAxiosError(erro) && erro.response?.data?.erro) return erro.response.data.erro;
  return 'Não foi possível falar com o servidor';
}

export function naoAutorizado(erro: unknown) {
  return axios.isAxiosError(erro) && erro.response?.status === 401;
}
