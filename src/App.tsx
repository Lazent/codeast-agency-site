import { useEffect } from "react";
import Experience from "./components/Experience";
import Navbar from "./components/Navbar";
import LegalPage from "./components/LegalPage";
import { DOC_BY_PATH } from "./lib/legal";

/**
 * Minimalny routing oparty o pathname (bez react-router).
 * /polityka-prywatnosci, /cookies, /regulamin  → dokumenty prawne
 * wszystko inne                                  → strona główna
 * Na hostingu ustaw fallback SPA (wszystkie ścieżki → index.html), patrz SETUP.md.
 */
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const doc = DOC_BY_PATH[path];

  useEffect(() => {
    if (!doc) document.title = "CODEAST | Digital Engineering Agency";
  }, [doc]);

  if (doc) return <LegalPage doc={doc} />;

  return (
    <>
      <Navbar />
      <Experience />
    </>
  );
}