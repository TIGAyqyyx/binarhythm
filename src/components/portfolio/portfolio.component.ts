import { Component, ChangeDetectionStrategy, inject, computed, signal, AfterViewInit, ViewChildren, QueryList, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="portfolio" class="relative py-12 lg:py-24 overflow-hidden border-t border-slate-100/50">
      
      <!-- Dynamic Background -->
      <div class="absolute inset-0 z-0 pointer-events-none">
         @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[3000ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom" alt="Portfolio Background">
          </div>
         }
         <!-- Light glass overlay -->
         <div class="absolute inset-0 bg-slate-50/90 backdrop-blur-[3px]"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 lg:mb-16 gap-6 reveal-on-scroll" #revealItem>
           <div class="max-w-2xl">
              <h2 class="text-indigo-600 font-bold tracking-wide uppercase text-xs mb-3 flex items-center gap-2">
                 <span class="w-6 h-[2px] bg-indigo-600"></span>
                 {{ texts().label }}
              </h2>
              <h3 class="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">{{ texts().headline }}</h3>
              <p class="text-slate-600 text-lg font-medium">{{ texts().subhead }}</p>
           </div>
           <div class="hidden md:block">
              <a href="#contact" class="px-6 py-3 rounded-xl bg-white/50 backdrop-blur border border-slate-300 text-slate-700 font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all flex items-center gap-2 group shadow-sm">
                 View all templates 
                 <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
           </div>
        </div>

        <!-- Horizontal Scroll for Mobile -->
        <div class="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 -mx-4 px-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8 sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0 no-scrollbar">
          @for (item of items(); track item.id; let i = $index) {
            <div class="min-w-[75vw] sm:min-w-0 snap-center group relative reveal-on-scroll perspective-1000" #revealItem [style.transitionDelay]="(i * 100) + 'ms'">
              
              <!-- Card Container -->
              <div class="relative bg-white/60 backdrop-blur rounded-3xl overflow-hidden shadow-lg border border-white/60 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 transform hover:-translate-y-2 hover:rotate-y-2">
                
                <!-- Image Container -->
                <div class="aspect-[4/5] overflow-hidden bg-slate-200 relative">
                   <div class="absolute inset-0 bg-slate-200 animate-pulse" *ngIf="!item.image"></div>
                   <img [src]="item.image" [alt]="item.title" class="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700">
                   
                   <!-- Overlay Gradient -->
                   <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300"></div>
                   
                   <!-- Content (Hover) -->
                   <div class="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <p class="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">{{ texts().templateType }}</p>
                      <h4 class="text-xl font-bold text-white mb-6">{{ item.title }}</h4>
                      
                      <a [href]="item.link" target="_blank" class="inline-flex items-center justify-center w-full py-3.5 bg-white text-slate-900 rounded-xl text-sm font-bold hover:bg-indigo-50 transition-colors shadow-lg">
                         {{ texts().preview }}
                         <svg class="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                   </div>
                </div>

                <!-- Content (Static/Mobile) -->
                <div class="p-4 md:hidden bg-white/90">
                   <h4 class="font-bold text-slate-900">{{ item.title }}</h4>
                   <a [href]="item.link" class="text-sm font-semibold text-indigo-600 mt-1 inline-block">预览详情 &rarr;</a>
                </div>

              </div>
            </div>
          }
        </div>
        
        <div class="md:hidden text-center mt-4">
           <a href="#contact" class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-slate-900 border border-slate-200 shadow-sm font-bold text-sm">查看更多 &rarr;</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    @keyframes slow-zoom {
      0% { transform: scale(1); }
      100% { transform: scale(1.15); }
    }
    .animate-slow-zoom {
      animation: slow-zoom 20s linear infinite alternate;
    }
    .perspective-1000 { perspective: 1000px; }
    .rotate-y-2 { transform: rotateY(2deg); }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `]
})
export class PortfolioComponent implements AfterViewInit, OnInit, OnDestroy {
  langService = inject(LanguageService);
  
  @ViewChildren('revealItem') revealItems!: QueryList<ElementRef>;
  
  backgroundImages = [
    'assets/picture/br/17.png',
    'assets/picture/br/18.png',
    'assets/picture/br/19.png',
    'assets/picture/br/20.png',
    'assets/picture/br/21.png'
  ];
  currentImageIndex = signal(0);
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex.update(i => (i + 1) % this.backgroundImages.length);
    }, 8000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  ngAfterViewInit() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.1 });
    this.revealItems.forEach(item => observer.observe(item.nativeElement));
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      label: isEn ? 'Portfolio' : '精选案例',
      headline: isEn ? 'Mobile-First Experiences' : '移动优先体验',
      subhead: isEn ? 'High-conversion templates designed for modern service businesses.' : '专为现代服务业设计的高转化率模板。',
      preview: isEn ? 'Live Preview' : '实时预览',
      templateType: isEn ? 'Mobile Ready' : '移动端适配',
      swipeHint: isEn ? 'Swipe to explore' : '左右滑动查看更多'
    };
  });

  items = signal([
    { id: 1, title: 'Template 1', image: 'assets/picture/1.png', link: 'https://www.pandafootspail.com' },
    { id: 2, title: 'Template 2', image: 'assets/picture/22.png', link: 'https://www.milinspail.com/' },
    { id: 3, title: 'Template 3', image: 'assets/picture/3.png', link: 'https://www.healthmassageks.com/' },
    { id: 4, title: 'Template 4', image: 'assets/picture/4.png', link: 'https://www.dragon88spa.online/' },
    { id: 5, title: 'Template 5', image: 'assets/picture/5.png', link: 'https://www.naturalandhealthmassage.com/' },
    { id: 6, title: 'Template 6', image: 'assets/picture/6.png', link: 'https://www.okvipmassage.com/' },
    { id: 7, title: 'Template 7', image: 'assets/picture/7.png', link: 'https://www.vitalityacupressure.com' },
    { id: 8, title: 'Template 8', image: 'assets/picture/8.png', link: 'https://www.japanesemassagenm.com' },
    { id: 9, title: 'Template 9', image: 'assets/picture/9.png', link: 'https://www.luckymassagespa.com' },
  ]);
}
