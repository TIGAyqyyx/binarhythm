import { Component, ChangeDetectionStrategy, inject, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="relative py-12 lg:py-24 overflow-hidden">
      <!-- Dynamic Background -->
      <div class="absolute inset-0 z-0 pointer-events-none">
         @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[2500ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom" alt="About Background">
          </div>
         }
         <div class="absolute inset-0 bg-white/90 backdrop-blur-[4px]"></div>
         <div class="absolute inset-0 bg-gradient-to-l from-white via-white/80 to-transparent"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          
          <!-- Image Composition -->
          <div class="relative order-2 lg:order-1 group perspective-1000 hidden lg:block">
             
             <!-- Main Floating Card -->
             <div class="relative z-10 rounded-[1rem] p-3 bg-white/60 backdrop-blur-xl shadow-2xl shadow-indigo-600/10 border border-white transform transition-transform duration-500 hover:rotate-y-6 hover:rotate-x-6">
               <div class="relative rounded-[1rem] overflow-hidden bg-gradient-to-br from-slate-50 to-indigo-50 aspect-[4/3] flex items-center justify-center border border-white">
                 <div class="absolute inset-0 bg-grid-slate opacity-20"></div>
                 <img src="assets/picture/Logo.avif" alt="Binarhythm Brand" class="w-full h-full object-cover drop-shadow-2xl transform transition-transform duration-500 group-hover:scale-110">
               </div>
             </div>
             
             <!-- Floating Background Elements -->
             <div class="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl z-0 animate-pulse"></div>
             <div class="absolute -bottom-10 -right-10 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl z-0 animate-pulse" style="animation-delay: 1s"></div>

             <!-- Floating Stats Card -->
             <div class="absolute -bottom-6 -right-6 z-20 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white hidden md:flex items-center gap-4 animate-float">
                <div class="w-14 h-14 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
                   <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                </div>
                <div>
                   <p class="text-3xl font-display font-bold text-slate-900">13+</p>
                   <p class="text-xs font-bold uppercase tracking-wider text-slate-500">{{ texts().yearsExp }}</p>
                </div>
             </div>
          </div>

          <div class="order-1 lg:order-2 flex flex-col">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur border border-slate-200 mb-6 shadow-sm order-1">
               <span class="w-2 h-2 rounded-full bg-cyan-500"></span>
               <span class="text-xs font-bold text-slate-600 tracking-wide uppercase">{{ texts().label }}</span>
            </div>
            
            <h3 class="text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-8 leading-[1.1] drop-shadow-sm order-2">
               {{ texts().headline }}
            </h3>

            <!-- Mobile Image (Optimized) -->
            <div class="lg:hidden relative mb-6 mt-4 flex justify-center order-4">
               <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/20 blur-3xl rounded-full pointer-events-none"></div>
               <img src="assets/picture/Logo.avif" alt="Binarhythm Brand" class="relative z-10 w-[20rem] h-[12rem] object-contain drop-shadow-xl">
            </div>
            
            <div class="space-y-6 text-lg text-slate-700 leading-relaxed mb-6 lg:mb-10 font-medium order-5 lg:order-4">
              <p>
                {{ texts().intro }} <strong class="text-transparent bg-clip-text bg-gradient-to-r from-[#84d6ea] to-[#00cdff] font-bold">Binarhythm</strong>, {{ texts().desc1 }}
              </p>
              <p class="text-slate-600">
                 {{ texts().desc2 }}
              </p>
            </div>

            <div class="grid grid-cols-2 gap-8 border-t border-slate-200/60 pt-8 order-3 lg:order-5">
              <div class="flex flex-col gap-3 group">
                 <div class="w-12 h-12 rounded-xl bg-green-50/80 backdrop-blur text-green-600 flex items-center justify-center transition-colors group-hover:bg-green-100 shadow-sm border border-green-100">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.343 1.414 1.414" /></svg>
                 </div>
                 <div>
                    <h4 class="font-bold text-slate-900 text-lg">{{ texts().feat1Title }}</h4>
                    <p class="text-sm text-slate-600 mt-1">{{ texts().feat1Desc }}</p>
                 </div>
              </div>
              <div class="flex flex-col gap-3 group">
                 <div class="w-12 h-12 rounded-xl bg-purple-50/80 backdrop-blur text-purple-600 flex items-center justify-center transition-colors group-hover:bg-purple-100 shadow-sm border border-purple-100">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                 </div>
                 <div>
                    <h4 class="font-bold text-slate-900 text-lg">{{ texts().feat2Title }}</h4>
                    <p class="text-sm text-slate-600 mt-1">{{ texts().feat2Desc }}</p>
                 </div>
              </div>
            </div>

          </div>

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
    .rotate-y-6 { transform: rotateY(6deg); }
    .rotate-x-6 { transform: rotateX(6deg); }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    .animate-float { animation: float 6s ease-in-out infinite; }
  `]
})
export class AboutComponent implements OnInit, OnDestroy {
  langService = inject(LanguageService);

  backgroundImages = [
    'assets/picture/br/22.png',
    'assets/picture/br/23.png',
    'assets/picture/br/24.png',
    'assets/picture/br/25.png',
  ];
  currentImageIndex = signal(0);
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex.update(i => (i + 1) % this.backgroundImages.length);
    }, 6500);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      label: isEn ? 'About Us' : '关于我们',
      headline: isEn ? 'Dedicated to impactful marketing solutions.' : '致力于高效的营销解决方案。',
      yearsExp: isEn ? 'Years Experience' : '年行业经验',
      intro: isEn ? 'We are' : '我们是',
      desc1: isEn 
        ? 'dedicated to providing impactful marketing solutions for entrepreneurs opening massage shops in the US. We specialize in tailored advertising strategies that combine cultural insights with creative design to help your business stand out.'
        : '致力于为在美国开设按摩店的创业者提供具影响力的营销解决方案。我们擅长结合文化洞察与创意设计，为您量身定制广告策略。',
      desc2: isEn
        ? 'Whether you need brand building, social media promotion, or advertising design, we transform your vision into a thriving presence.'
        : '无论是品牌建设、社交媒体推广，还是广告设计，我们都能将您的愿景转化为蓬勃发展的业务。',
      feat1Title: isEn ? 'Advertising Design' : '广告设计',
      feat1Desc: isEn ? 'Creative visuals that convert.' : '高转化率的创意视觉。',
      feat2Title: isEn ? 'Promotion Platforms' : '多平台推广',
      feat2Desc: isEn ? 'Multi-channel strategies.' : '多渠道推广策略。',
    };
  });
}
