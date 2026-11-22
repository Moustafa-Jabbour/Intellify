import { createSlice } from "@reduxjs/toolkit";

interface LanguageInterFace {
  value: "AR" | "EN";
}
//Default value :
const initialState: LanguageInterFace = {
  value: "EN",
};

const LanguageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    changeLanguage: (state) => {
      state.value === "AR" ? (state.value = "EN") : (state.value = "AR");
    },
  },
});

export default LanguageSlice.reducer;
export const { changeLanguage } = LanguageSlice.actions;
