import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import {
  basenameFor,
  LanguageContext,
  LANGUAGES,
  loadCatalog,
  resolveLanguage,
} from "./i18n";
import "./index.css";

const language = resolveLanguage(window.location.pathname);
const spec = LANGUAGES[language];

const basename = `${basenameFor(language)}/`.replace(/\/+$/, "/");

const root = document.documentElement;
root.lang = language;
root.dir = spec.direction;
root.dataset.script = spec.script;

void loadCatalog(language).then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <BrowserRouter basename={basename}>
        <LanguageContext value={language}>
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </LanguageContext>
      </BrowserRouter>
    </StrictMode>,
  );
});
