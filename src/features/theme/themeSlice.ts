import { createSlice } from "@reduxjs/toolkit";

interface ThemeState {
  value: "dark" | "light";
}
//Default value :
//The function responsible of reading the theme settings stored in local storage:
const loadSavedTheme = (): ThemeState => {
  try {
    const saved = localStorage.getItem("Intellify-theme");
    if (saved === "dark" || saved === "light") {
      const initialState: ThemeState = { value: saved };
      return initialState;
    }
  } catch {
    // Ignore storage access errors
  }
  const initialState: ThemeState = { value: "light" };
  return initialState; // Fallback if nothing is saved yet
};

const themeSlice = createSlice({
  name: "theme",
  initialState: loadSavedTheme(),
  reducers: {
    changeTheme: (state) => {
      state.value === "light"
        ? (state.value = "dark")
        : (state.value = "light");
    },
  },
});

export default themeSlice.reducer;
export const { changeTheme } = themeSlice.actions;
