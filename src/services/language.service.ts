import { Injectable, signal } from '@angular/core';

export type Lang = 'en' | 'zh';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  // Set default language to Chinese
  currentLang = signal<Lang>('zh');

  toggleLang() {
    this.currentLang.update(lang => lang === 'en' ? 'zh' : 'en');
  }

  setLang(lang: Lang) {
    this.currentLang.set(lang);
  }
}