import { useContext, useState } from "react";
import PreferencesContext from "../contexts/PreferencesContext";

function PreferencesForm() {
  //access language from context to update labels, and setLanguage function
  const { language, setLanguage, fontSize, setFontSize } =
    useContext(PreferencesContext);

  // local state for the form input (just language for now)
  const [formLanguage, setFormLanguage] = useState("en");
  const [formFontSize, setFormFontSize] = useState("fs-5");

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // update the global language preference via the context
    setLanguage(formLanguage);
    setFontSize(formFontSize);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`card shadow mb-3`}
      style={{ padding: "20px" }}
    >
      <div className="card-body">
        <div className="mb-3">
          <label htmlFor="language" className="form-label">
            {language === "en" ? "Language:" : "Idioma:"}
          </label>
          <select
            name="language"
            id="language"
            className="form-select"
            value={formLanguage} // Make it a controlled component
            onChange={(e) => setFormLanguage(e.target.value)}
          >
            <option value="en">
              {language === "en" ? "English" : "Inglés"}
            </option>
            <option value="es">
              {language === "en" ? "Spanish" : "Español"}
            </option>
          </select>
          <label htmlFor="font-size" className="form-label">
            {language === "en" ? "Font Size" : "Tamano de font"}
          </label>
          <select
            name="font-size"
            id="font-size"
            value={formFontSize}
            onChange={(e) => setFormFontSize(e.target.value)}
          >
            <option value="fs-1">Large</option>
            <option value="fs-3">Medium</option>
            <option value="fs-5">Small</option>
          </select>
        </div>
        <button type="submit" className="btn btn-sm btn-primary w-100">
          {language === "en" ? "Set Language" : "Elegir idioma"}
        </button>
      </div>
    </form>
  );
}
export default PreferencesForm;
