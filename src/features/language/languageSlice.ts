import { createSlice } from "@reduxjs/toolkit";

interface LanguageInterFace {
  value: "AR" | "EN";
}
//Default value :
//The function responsible of reading the language settings stored in local storage:
const loadSavedLanguage = (): LanguageInterFace => {
  try {
    const saved = localStorage.getItem("Intellify-language");
    if (saved === "AR" || saved === "EN") {
      const initialState: LanguageInterFace = { value: saved };
      return initialState;
    }
  } catch {
    // Ignore storage access errors
  }
  const initialState: LanguageInterFace = { value: "EN" };
  return initialState; // Fallback if nothing is saved yet
};

const LanguageSlice = createSlice({
  name: "language",
  initialState: loadSavedLanguage(),
  reducers: {
    changeLanguage: (state) => {
      state.value === "AR" ? (state.value = "EN") : (state.value = "AR");
    },
  },
});

export default LanguageSlice.reducer;
export const { changeLanguage } = LanguageSlice.actions;
