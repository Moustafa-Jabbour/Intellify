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
const store = configureStore({
  reducer: {
    theme: themeReducer,
    language: languageReducer,
  },

  middleware: (getGefaultMiddleware) =>
    getGefaultMiddleware().prepend(listenerMiddleware.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
