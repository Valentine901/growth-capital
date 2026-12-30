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

function LangTranslator() {
  const containerRef = useRef(null);

  useEffect(() => {
    widget ??= createWidget();
    containerRef.current.appendChild(widget);
  }, []);

  return (
    <div
      ref={containerRef}
      className="[&_select]:h-10 [&_select]:w-28 [&_select]:cursor-pointer [&_select]:rounded-md [&_select]:border [&_select]:border-gray-800 [&_select]:bg-black [&_select]:px-2 [&_select]:text-sm [&_select]:text-white"
    />
  );
}

export default LangTranslator;