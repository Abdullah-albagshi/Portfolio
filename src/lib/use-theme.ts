import { useSyncExternalStore } from 'react';
import { isTheme, THEME_KEY, type ThemeName } from './themes';

const listeners = new Set<() => void>();

export const currentTheme = (): ThemeName => {
	const name = document.documentElement.dataset.theme;
	return isTheme(name) ? name : 'mixed';
};

export const setTheme = (name: ThemeName) => {
	document.documentElement.dataset.theme = name;
	try {
		localStorage.setItem(THEME_KEY, name);
	} catch {
		// Private windows can refuse storage; the choice then lasts for this visit
	}
	listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
	listeners.add(listener);
	return () => void listeners.delete(listener);
};

export const useTheme = () => useSyncExternalStore(subscribe, currentTheme, () => 'mixed' as ThemeName);
