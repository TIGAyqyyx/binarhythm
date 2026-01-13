import { Component, ChangeDetectionStrategy, inject, computed, signal, HostListener } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 transition-transform duration-300"
            [class.-translate-y-full]="hiddenNavbar()">
      
      <!-- Language Switcher (Desktop) -->
      <div class="hidden lg:flex absolute top-7 right-8 z-50 items-center bg-white/80 backdrop-blur-md rounded-lg p-1 gap-1 shadow-sm border border-white/20 transition-all hover:bg-white">
        <button (click)="setLang('zh')" 
                class="px-3 py-1.5 rounded-md text-xs font-bold transition-all"
                [class.bg-white]="langService.currentLang() !== 'en'"
                [class.shadow-sm]="langService.currentLang() !== 'en'"
                [class.text-slate-900]="langService.currentLang() !== 'en'"
                [class.text-slate-400]="langService.currentLang() === 'en'">
          中文
        </button>
        <button (click)="setLang('en')" 
                class="px-3 py-1.5 rounded-md text-xs font-bold transition-all"
                [class.bg-white]="langService.currentLang() === 'en'"
                [class.shadow-sm]="langService.currentLang() === 'en'"
                [class.text-slate-900]="langService.currentLang() === 'en'"
                [class.text-slate-400]="langService.currentLang() !== 'en'">
          EN
        </button>
      </div>

      <!-- Floating Glass Island -->
      <div class="w-full max-w-6xl rounded-2xl glass shadow-lg shadow-slate-900/5 border border-white/60 px-4 py-3 transition-all duration-300 backdrop-blur-xl"
           [ngClass]="isMenuOpen() ? 'bg-white' : 'bg-white/70'">
        
        <div class="flex justify-between items-center">
          
          <!-- Logo -->
          <a href="#" class="flex-shrink-0 flex items-center gap-3 pl-1 group" (click)="closeMenu()">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#84d6ea] to-[#00cdff] flex items-center justify-center text-white font-bold font-display shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              B
            </div>
            <span class="font-display font-bold text-lg tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">Binarhythm</span>
          </a>

          <!-- Desktop Nav -->
          <nav class="hidden lg:flex items-center gap-1">
            @for (item of navItems(); track item.id) {
              <a [href]="item.href" 
                 class="px-5 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50/80 transition-all duration-200">
                {{ item.label }}
              </a>
            }
          </nav>

          <!-- Desktop Actions -->
          <div class="hidden lg:flex items-center gap-3">
            <a href="#contact" 
               class="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold shadow-lg hover:shadow-indigo-500/20 hover:bg-slate-800 hover:scale-[1.02] active:scale-95 transition-all">
              {{ texts().contactBtn }}
            </a>
          </div>

          <!-- Mobile Toggle -->
          <div class="lg:hidden flex items-center gap-3">
            <div class="flex items-center bg-slate-100/80 rounded-lg p-1 gap-1">
              <button (click)="setLang('zh')" 
                      class="px-2 py-1.5 rounded-md text-[10px] font-bold transition-all"
                      [class.bg-white]="langService.currentLang() !== 'en'"
                      [class.shadow-sm]="langService.currentLang() !== 'en'"
                      [class.text-slate-900]="langService.currentLang() !== 'en'"
                      [class.text-slate-400]="langService.currentLang() === 'en'">
                中文
              </button>
              <button (click)="setLang('en')" 
                      class="px-2 py-1.5 rounded-md text-[10px] font-bold transition-all"
                      [class.bg-white]="langService.currentLang() === 'en'"
                      [class.shadow-sm]="langService.currentLang() === 'en'"
                      [class.text-slate-900]="langService.currentLang() === 'en'"
                      [class.text-slate-400]="langService.currentLang() !== 'en'">
                EN
              </button>
            </div>
            <button (click)="toggleMenu()" class="p-2 -mr-2 text-slate-600 bg-white overflow-hidden hover:bg-slate-100 rounded-full transition-colors active:bg-slate-200" aria-label="Toggle Menu">
              @if (!isMenuOpen()) {
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              } @else {
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              }
            </button>
          </div>
        </div>

        <!-- Mobile Menu Dropdown -->
        @if (isMenuOpen()) {
          <div class="lg:hidden fixed inset-x-0 top-[76px] bottom-0 bg-slate-50/60 backdrop-blur-xl z-40 flex flex-col p-6 animate-fade-in border-t border-slate-100">
             <div class="flex flex-col gap-2 flex-grow bg-white rounded-3xl p-4 shadow-2xl border border-slate-100">
               @for (item of navItems(); track item.id) {
                 <a [href]="item.href" (click)="closeMenu()" class="flex items-center justify-between px-4 py-4 rounded-xl hover:bg-slate-50 text-slate-900 font-bold text-lg border-b border-slate-50 last:border-0 group">
                   {{ item.label }}
                   <svg class="w-5 h-5 text-slate-300 group-hover:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                 </a>
               }
             </div>
             <div class="mt-auto pb-safe">
               <a href="#contact" (click)="closeMenu()" class="flex items-center justify-center w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-lg shadow-xl shadow-indigo-500/20 active:scale-95 transition-transform">
                 {{ texts().contactBtn }}
               </a>
               <p class="text-center text-slate-400 text-xs mt-6 font-medium tracking-wide">© 2026 Binarhythm Inc.</p>
             </div>
          </div>
        }
      </div>
    </header>
  `,
  styles: [`
    .glass {
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
    }
    .pb-safe {
      padding-bottom: env(safe-area-inset-bottom, 2rem);
    }
  `]
})
export class NavbarComponent {
  langService = inject(LanguageService);
  isMenuOpen = signal(false);
  lastScrollY = 0;
  hiddenNavbar = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScrollY = window.scrollY;
    if (currentScrollY > this.lastScrollY && currentScrollY > 100 && !this.isMenuOpen()) {
      this.hiddenNavbar.set(true);
    } else {
      this.hiddenNavbar.set(false);
    }
    this.lastScrollY = currentScrollY;
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      contactBtn: isEn ? 'Get Started' : '立即开始'
    };
  });

  navItems = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return [
      { id: 'about', label: isEn ? 'About' : '关于', href: '#about' },
      { id: 'service', label: isEn ? 'Services' : '服务', href: '#features' },
      { id: 'portfolio', label: isEn ? 'Portfolio' : '案例', href: '#portfolio' },
      { id: 'pricing', label: isEn ? 'Pricing' : '套餐', href: '#pricing' },
      { id: 'team', label: isEn ? 'Team' : '团队', href: '#team' }
    ];
  });

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
    if (this.isMenuOpen()) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMenu() {
    this.isMenuOpen.set(false);
    document.body.style.overflow = '';
  }

  setLang(lang: 'en' | 'zh') {
    const current = this.langService.currentLang();
    if ((lang === 'en' && current !== 'en') || (lang === 'zh' && current === 'en')) {
      this.langService.toggleLang();
    }
  }
}