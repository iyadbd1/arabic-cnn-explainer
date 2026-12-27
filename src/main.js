import App from './App.svelte';
import { get } from 'svelte/store';
import { locale, applyDocumentLocale } from './i18n';

applyDocumentLocale(get(locale));

const app = new App({
	target: document.body,
	props: {}
});

export default app;