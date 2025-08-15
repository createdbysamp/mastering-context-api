import { createContext } from "react";

// create dummy setLanguage funtion for the default context value
const setLanguage = () => {
  console.warn("setLanguage called the dummy function");
};

const setFontSize = () => {
  console.warn("setFontSize called the dummy function")
}

// create the context with a default value that includes the initial language preference

const PreferencesContext = createContext({
  language: "en",
  setLanguage,
  fontSize: "fs-5",
  setFontSize,
});

export default PreferencesContext;