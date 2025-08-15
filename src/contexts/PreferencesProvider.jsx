import { useState } from "react";
import PreferencesContext from "./PreferencesContext";

function PreferencesProvider({ children }) {
  const [language, setLanguage] = useState("en");
  const [fontSize, setFontSize] = useState("fs-5");

  return (
    <PreferencesContext.Provider
      value={{ language, setLanguage, fontSize, setFontSize }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}
export default PreferencesProvider;
