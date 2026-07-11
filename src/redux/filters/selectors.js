import { createSelector } from '@reduxjs/toolkit';
import { selectContacts } from '../contacts/selectors';

// Arama kutusundaki metni alan temel seçici
export const selectNameFilter = (state) => state.filters.name;
export const selectFilter = (state) => state.filters.name; 

// Hem kişileri hem de filtre metnini izler, sadece biri değiştiğinde filtreleme yapar.
export const selectFilteredContacts = createSelector(
  [selectContacts, selectNameFilter],
  (contacts, filter) => {
    // Eğer rehber henüz yüklenmediyse veya boşsa boş dizi dön
    if (!contacts) return [];
    
    // Arama kutusuna yazılan metne göre filtreleme yap (büyük/küçük harf duyarsız)
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(filter.toLowerCase())
    );
  }
);
