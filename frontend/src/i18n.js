import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          welcome: "Welcome to our website",
          about: "About Us",
          contact: "Contact Us",
          login: "Login"
        }
      },

      fr: {
        translation: {
          welcome: "Bienvenue sur notre site",
          about: "À propos",
          contact: "Contactez-nous",
          login: "Connexion"
        }
      },

      es: {
        translation: {
          welcome: "Bienvenido a nuestro sitio web",
          about: "Sobre nosotros",
          contact: "Contáctenos",
          login: "Iniciar sesión"
        }
      }
    },

    lng: "en",
    fallbackLng: "en",

    interpolation: {
      escapeValue: false
    }
  });

export default i18n;