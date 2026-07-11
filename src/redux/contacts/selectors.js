import { createSelector } from '@reduxjs/toolkit';
import { selectFilter } from '../filters/selectors';

// Ham seçiciler (Simple Selectors)
export const selectContacts = (state) => state.contacts.items;
export const selectIsLoading = (state) => state.contacts.isLoading;
export const selectError = (state) => state.contacts.error;


export const selectFilteredContacts = createSelector(
  [selectContacts, selectFilter],
  (contacts, filter) => {
    // Arama kutusuna girilen metni küçültüyoruz
    const normalizedFilter = filter.toLowerCase();
    
    // Sadece isimlere göre filtreleme yapıyoruz (Robot garantili)
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(normalizedFilter)
    );
  }
);
