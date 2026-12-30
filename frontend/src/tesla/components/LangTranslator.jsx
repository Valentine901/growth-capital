import { useEffect, useRef } from "react";

const LANGUAGES = [
  "en", // English
  "fr", // French
  "es", // Spanish
  "de", // German
  "pt", // Portuguese
  "it", // Italian
  "nl", // Dutch
  "ru", // Russian
  "uk", // Ukrainian
  "pl", // Polish
  "sv", // Swedish
  "tr", // Turkish
  "ar", // Arabic
  "hi", // Hindi
  "zh-CN", // Chinese (Simplified)
  "ja", // Japanese
  "ko", // Korean
];

const THEMES = {
  dark: "[&_select]:border-gray-800 [&_select]:bg-black [&_select]:text-white",
  light: "[&_select]:border-gray-300 [&_select]:bg-white [&_select]:text-gray-800 [&_select]:hover:border-blue-800",
};

let widget; // created once and reused

const createWidget = () => {
  const host = document.createElement("div");
  host.id = "gtranslate";

  window.gtranslateSettings = {
    default_language: "en",
    languages: LANGUAGES,
    wrapper_selector: "#gtranslate",
  };

  const script = document.createElement("script");
  script.src = "https://cdn.gtranslate.net/widgets/latest/dropdown.js";
  script.defer = true;
  document.body.appendChild(script);

  return host;
};

function LangTranslator({ theme = "dark" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    widget ??= createWidget();
    containerRef.current.appendChild(widget);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`[&_select]:h-10 [&_select]:w-28 [&_select]:cursor-pointer [&_select]:rounded-lg [&_select]:border [&_select]:px-2 [&_select]:text-sm ${THEMES[theme]}`}
    />
  );
}

export default LangTranslator;