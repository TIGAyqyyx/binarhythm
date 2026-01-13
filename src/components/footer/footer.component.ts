import { Component, ChangeDetectionStrategy, inject, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="relative pt-12 lg:pt-20 pb-8 lg:pb-12 overflow-hidden border-t border-white/20 text-slate-800">
      
      <!-- Dynamic Background -->
      <div class="absolute inset-0 z-0 pointer-events-none">
         @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[3000ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom opacity-40" alt="Footer Background">
          </div>
         }
         <div class="absolute inset-0 bg-white/90 backdrop-blur-[5px]"></div>
         <div class="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-10 lg:mb-20">
          <div class="col-span-2 lg:col-span-2 pr-8">
             <div class="flex items-center gap-3 mb-6">
                <img src="assets/picture/Binarhythm (logo).png" alt="Binarhythm" class="w-10 h-10 object-contain">
                <span class="font-display font-bold text-xl text-slate-900 tracking-tight">Binarhythm</span>
             </div>
             <p class="text-slate-600 text-sm leading-relaxed mb-6 max-w-sm font-medium">
              {{ texts().description }}
             </p>
          </div>
          
          <div>
            <h4 class="font-bold text-slate-900 mb-6 text-sm tracking-widest uppercase">{{ texts().product }}</h4>
            <ul class="space-y-4 text-sm text-slate-600 font-medium">
              <li><a href="#features" class="hover:text-indigo-600 transition-colors">{{ texts().features }}</a></li>
              <li><a href="#pricing" class="hover:text-indigo-600 transition-colors">{{ texts().pricing }}</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-slate-900 mb-6 text-sm tracking-widest uppercase">{{ texts().company }}</h4>
            <ul class="space-y-4 text-sm text-slate-600 font-medium">
              <li><a href="#about" class="hover:text-indigo-600 transition-colors">{{ texts().about }}</a></li>
              <li><a href="#contact" class="hover:text-indigo-600 transition-colors">{{ texts().contact }}</a></li>
            </ul>
          </div>

          <div>
             <h4 class="font-bold text-slate-900 mb-6 text-sm tracking-widest uppercase">{{ texts().connect }}</h4>
             <ul class="space-y-4 text-sm text-slate-600 font-medium">
                <li>asianmassagebook6@gmail.com</li>
                <li>972-666-0771</li>
                <li>Rockwall, TX 75087</li>
             </ul>
          </div>
        </div>
        
        <div class="flex justify-center gap-4 mb-8">
           <a href="#" class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white transition-all duration-300 group" aria-label="Facebook">
             <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.962.925-1.962 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
           </a>
           <a href="#" class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-black hover:text-white transition-all duration-300 group" aria-label="X (Twitter)">
             <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 7.658 6.064-7.658zm-1.29 19.495h2.038L6.486 3.24H4.298l13.312 17.408z"/></svg>
           </a>
           <a href="#" class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-pink-600 hover:text-white transition-all duration-300 group" aria-label="Instagram">
             <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
           </a>
           <a href="#" class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-black hover:text-white transition-all duration-300 group" aria-label="TikTok">
             <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
           </a>
        </div>

        <div class="border-t border-slate-300/50 pt-8 flex justify-center items-center">
          <p class="text-slate-500 text-xs font-medium tracking-wide text-center">{{ texts().rights }}</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    @keyframes slow-zoom {
      0% { transform: scale(1); }
      100% { transform: scale(1.15); }
    }
    .animate-slow-zoom {
      animation: slow-zoom 20s linear infinite alternate;
    }
  `]
})
export class FooterComponent implements OnInit, OnDestroy {
  langService = inject(LanguageService);
  
  backgroundImages = [
    'assets/picture/br/10.png',
    'assets/picture/br/11.png',
    'assets/picture/br/12.png',
  ];
  currentImageIndex = signal(0);
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex.update(i => (i + 1) % this.backgroundImages.length);
    }, 12000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      description: isEn 
        ? 'We are Binarhythm, dedicated to providing impactful marketing solutions for entrepreneurs opening massage shops in the US. We specialize in tailored advertising strategies combining cultural insights with creative design.'
        : '我们是百纳广告公司，致力于为在美国开设按摩店的商家提供有影响力的营销解决方案。我们专注于量身定制的广告策略，将文化洞察与创意设计相结合，帮助您的业务脱颖而出。无论您需要品牌建设、社交媒体推广还是广告设计，我们都能将您的愿景转化为蓬勃发展的存在。',
      product: isEn ? 'Product' : '产品',
      features: isEn ? 'Features' : '服务项目',
      pricing: isEn ? 'Pricing' : '方案套餐',
      company: isEn ? 'Company' : '公司信息',
      about: isEn ? 'About' : '关于我们',
      contact: isEn ? 'Contact' : '联系我们',
      connect: isEn ? 'Connect' : '联系方式',
      rights: isEn ? '© 2026 Binarhythm Inc. All rights reserved.' : '© 2026 Binarhythm Inc. 保留所有权利。'
    };
  });
}
