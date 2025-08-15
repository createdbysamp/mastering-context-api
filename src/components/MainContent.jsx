import { useContext } from "react";
import PreferencesContext from "../contexts/PreferencesContext";

function MainContent() {
  // consume the language preferences from context
  const { language, fontSize } = useContext(PreferencesContext);

  // define content based on language
  const content = {
    en: {
      heading: "Welcome",
      body: "Use the form above to set your language preference. This setting will help customize your experience throughout the app.",
    },
    es: {
      heading: "bienvenido",
      body: "Usa la forma de arriba para eligir tu idioma. Esta opcion personalizara tu experiencia por toda la aplicacion.",
    },
  };

  // select content based on language, fallback to english

  const { heading, body } = content[language] || content.en;

  return (
    <main className={`card shadow`} style={{ padding: "20px" }}>
      <div className="card-body">
        <h1 className="card-title mb-3">{heading}</h1>
        <p className={`lead ${fontSize}`}>{body}</p>
      </div>
    </main>
  );
}

export default MainContent;
