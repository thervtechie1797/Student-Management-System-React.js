import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "../features/booksSlice";
import studentsReducer from "../features/studentsSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    students: studentsReducer,
  },
});
