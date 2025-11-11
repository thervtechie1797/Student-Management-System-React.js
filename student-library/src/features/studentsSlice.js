import { createSlice } from "@reduxjs/toolkit";
import { deleteBook } from "./booksSlice";

const studentsSlice = createSlice({
  name: "students",
  initialState: JSON.parse(localStorage.getItem("students")) || [],
  reducers: {
    addStudent: (state, action) => {
      state.push({
        id: Date.now(),
        ...action.payload,
      });
      localStorage.setItem("students", JSON.stringify(state));
    },
    deleteStudent: (state, action) => {
      const updated = state.filter((s) => s.id !== action.payload);
      localStorage.setItem("students", JSON.stringify(updated));
      return updated;
    },
  },
});

export const { addStudent, deleteStudent } = studentsSlice.actions;
export default studentsSlice.reducer;
