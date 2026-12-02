import { NativeModules, Platform } from 'react-native';

export type AppLang = 'es' | 'en';

export function getDeviceLanguage(): AppLang {
  try {
    let locale = '';
    if (Platform.OS === 'android') {
      locale = NativeModules.I18nManager?.localeIdentifier ?? '';
    } else if (Platform.OS === 'ios') {
      locale =
        NativeModules.SettingsManager?.settings?.AppleLocale ??
        NativeModules.SettingsManager?.settings?.AppleLanguages?.[0] ??
        '';
    }
    if (!locale && typeof Intl !== 'undefined') {
      locale = Intl.DateTimeFormat().resolvedOptions().locale ?? '';
    }
    return locale.toLowerCase().startsWith('es') ? 'es' : 'en';
  } catch {
    return 'es';
  }
}

export const LANG: AppLang = getDeviceLanguage();
export const isEn = LANG === 'en';
