import { createSlice } from "@reduxjs/toolkit";

const booksSlice = createSlice({
  name: "books",
  initialState: JSON.parse(localStorage.getItem("books")) || [],
  reducers: {
    addBook: (state, action) => {
      state.push({
        id: Date.now(),
        ...action.payload,
      });
      localStorage.setItem("books", JSON.stringify(state));
    },
    deleteBook: (state, action) => {
      const updated = state.filter((b) => b.id !== action.payload);
      localStorage.setItem("books", JSON.stringify(updated));
      return updated;
    },
  },
});

export const { addBook, deleteBook } = booksSlice.actions;
export default booksSlice.reducer;
