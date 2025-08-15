import { useState } from "react";
import MainContent from "./components/MainContent";
import PreferencesProvider from "./contexts/PreferencesProvider";
import PreferencesForm from "./components/PreferencesForm";

function App() {
  return (
    <div>
      <PreferencesProvider>
        <PreferencesForm />
        <MainContent />
      </PreferencesProvider>
    </div>
  );
}

export default App;
