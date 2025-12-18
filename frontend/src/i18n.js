import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { login: 'Login', dashboard: 'Dashboard' } },
    hi: { translation: { login: 'लॉगिन', dashboard: 'डैशबोर्ड' } }
  },
  lng: 'en',
  fallbackLng: 'en'
});

export default i18n;
