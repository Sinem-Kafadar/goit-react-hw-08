import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';


/*
 * GET @ /contacts
 * Giriş yapmış kullanıcının kişilerini çeker
 */
export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get('/contacts');
      return response.data; // API bize kullanıcının özel kişi listesini döner
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
 * POST @ /contacts
 * body: { name, number }
 * Giriş yapmış kullanıcının rehberine yeni kişi ekler
 */
export const addContact = createAsyncThunk(
  'contacts/addContact',
  async (contact, thunkAPI) => {
    try {
      const response = await axios.post('/contacts', contact);
      return response.data; // Eklenen yeni kişiyi döner
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
 * DELETE @ /contacts/:id
 * Kullanıcının rehberinden belirtilen ID'li kişiyi siler
 */
export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (contactId, thunkAPI) => {
    try {
      const response = await axios.delete(`/contacts/${contactId}`);
      return response.data; // Silinen kişinin bilgisini veya ID'sini döner
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);