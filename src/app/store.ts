import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import themeReducer, { changeTheme } from "../features/theme/themeSlice";
import languageReducer, {
  changeLanguage,
} from "../features/language/languageSlice";

const listenerMiddleware = createListenerMiddleware();
listenerMiddleware.startListening({
  actionCreator: changeLanguage,
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    try {
      localStorage.setItem("Intellify-language", state.language.value);
    } catch {
      //Ignore storage access
    }
  },
});
listenerMiddleware.startListening({
  actionCreator: changeTheme,
  effect: (_action, listenerApi) => {
    const satte = listenerApi.getState() as RootState;
    try {
      localStorage.setItem("Intellify-theme", satte.theme.value);
    } catch {
      //Ignore storage access
    }
  },
});
//The function responsible of reading the language settings stored in local storage:
const loadSavedLanguage = (): "AR" | "EN" => {
  try {
    const saved = localStorage.getItem("Intellify-language");
    if (saved === "AR" || saved === "EN") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return "EN"; // Fallback if nothing is saved yet
};
//The function responsible of reading the theme settings stored in local storage:
const loadASavedTheme = (): "dark" | "light" => {
  try {
    const saved = localStorage.getItem("Intellify-theme");
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return "light"; // Fallback if nothing is saved yet
};
const store = configureStore({
  reducer: {
    theme: themeReducer,
    language: languageReducer,
  },
  preloadedState: {
    language: {
      value: loadSavedLanguage(),
    },
    theme: {
      value: loadASavedTheme(),
    },
  },
  middleware: (getGefaultMiddleware) =>
    getGefaultMiddleware().prepend(listenerMiddleware.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
