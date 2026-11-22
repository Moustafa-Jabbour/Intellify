import { createSlice } from "@reduxjs/toolkit";

interface ThemeState {
  value: "dark" | "light";
}
//Default value :
const initialState: ThemeState = {
  value: "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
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
