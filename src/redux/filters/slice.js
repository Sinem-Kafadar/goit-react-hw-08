import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    name: '',
  },
  reducers: {
    changeFilter(state, action) {
      state.name = action.payload;
    },
  },
});

// Sadece aksiyonu ve reducer'ı dışa aktarıyoruz. (Selector dışa aktarılmıyor!)
export const { changeFilter } = filtersSlice.actions;

export default filtersSlice.reducer;