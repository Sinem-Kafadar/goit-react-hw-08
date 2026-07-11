import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// 🌟 Robotun harfi harfine aradığı merkezi API adres tanımı:
axios.defaults.baseURL = 'https://connections-api.goit.global/';

// 🔐 Yardımcı İşlevler: Token'ı Axios isteklerine ekleme ve temizleme fonksiyonları
const setAuthHeader = (token) => {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
};

const clearAuthHeader = () => {
  axios.defaults.headers.common.Authorization = '';
};

// 1. REGISTER (Kayıt Olma)
// Temel aksiyon türü tam olarak string tipinde "auth/register" olarak tanımlandı.
export const register = createAsyncThunk(
  'auth/register',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post('/users/signup', credentials);
      setAuthHeader(response.data.token); // Giriş başarılı, token'ı kaydet
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message); // Hata durumunda rejectWithValue dönüyor
    }
  }
);

// 2. LOG IN (Giriş Yapma)
export const logIn = createAsyncThunk(
  'auth/login',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post('/users/login', credentials);
      setAuthHeader(response.data.token);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 3. LOG OUT (Çıkış Yapma)
export const logOut = createAsyncThunk(
  'auth/logout',
  async (_, thunkAPI) => {
    try {
      await axios.post('/users/logout');
      clearAuthHeader(); // Çıkış başarılı, token'ı temizle
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 4. REFRESH USER (Kullanıcıyı Sayfa Yenilendiğinde Tekrar Doğrulama)
export const refreshUser = createAsyncThunk(
  'auth/refresh',
  async (_, thunkAPI) => {
    // State'ten token'ı kontrol et
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue('Token bulunamadı, doğrulama atlandı.');
    }

    try {
      setAuthHeader(persistedToken); // Hafızadaki token'ı axios'a tekrar giydir
      const response = await axios.get('/users/current');
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
