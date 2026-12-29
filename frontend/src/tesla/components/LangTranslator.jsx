import { useEffect } from "react";

function LangTranslator() {
  useEffect(() => {
    window.gtranslateSettings = {
      default_language: "en",
      languages: [
        "en",
        "fr",
        "es",
        "de",
        "pt",
        "zh-CN",
        "ar",
        "ha",
        "yo",
        "ig"
      ],
      wrapper_selector: "#gtranslate"
    };

    const script = document.createElement("script");

    script.src =
      "https://cdn.gtranslate.net/widgets/latest/dropdown.js";

    script.defer = true;

    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return <div id="gtranslate"></div>;
}

export default LangTranslator;