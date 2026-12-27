import { writable, derived, get } from 'svelte/store';
import en from './en.json';
import ar from './ar.json';

const STORAGE_KEY = 'cnn-explainer-locale';
const dictionaries = { en, ar };

const resolveKey = (dict, key) => {
  return key.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, dict);
};

const interpolate = (template, vars) => {
  if (!vars || typeof template !== 'string') return template;
  return template.replace(/\{(\w+)\}/g, (match, name) => {
    return Object.prototype.hasOwnProperty.call(vars, name) ? vars[name] : match;
  });
};

const getInitialLocale = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch (e) {
    // Ignore storage access errors
  }
  return 'en';
};

export const applyDocumentLocale = (lang) => {
  if (typeof document === 'undefined') return;
  const safeLang = lang === 'ar' ? 'ar' : 'en';
  document.documentElement.lang = safeLang;
  document.documentElement.dir = safeLang === 'ar' ? 'rtl' : 'ltr';
  const title = resolveKey(dictionaries[safeLang], 'meta.pageTitle');
  if (title) {
    document.title = title;
  }
};

export const locale = writable(getInitialLocale());

export const toggleLocale = () => {
  locale.update(current => {
    const next = current === 'en' ? 'ar' : 'en';
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Ignore storage access errors
    }
    applyDocumentLocale(next);
    return next;
  });
};

export const setLocale = (next) => {
  const safeNext = next === 'ar' ? 'ar' : 'en';
  locale.set(safeNext);
  try {
    window.localStorage.setItem(STORAGE_KEY, safeNext);
  } catch (e) {
    // Ignore storage access errors
  }
  applyDocumentLocale(safeNext);
};

export const translate = (lang, key, vars) => {
  const dict = dictionaries[lang] || en;
  let value = resolveKey(dict, key);
  if (value === undefined) {
    value = resolveKey(en, key);
  }
  if (value === undefined) {
    return key;
  }
  return interpolate(value, vars);
};

export const t = derived(locale, ($locale) => {
  return (key, vars) => translate($locale, key, vars);
});

export const getT = (key, vars) => translate(get(locale), key, vars);
