import { Component, ChangeDetectionStrategy, inject, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50" (mousemove)="onMouseMove($event)">
      
      <!-- Dynamic Background Slideshow -->
      <div class="absolute inset-0 z-0">
        @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom" alt="Background scenery">
          </div>
        }
        
        <!-- Bright Overlay to ensure text readability -->
        <div class="absolute inset-0 bg-white/70 backdrop-blur-[2px]"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 pb-8 lg:pt-20 lg:pb-16">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          
          <!-- Text Content -->
          <div class="text-left relative">
            
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-slate-200 shadow-sm mb-8 animate-fade-in hover:border-indigo-200 transition-colors cursor-default">
              <span class="relative flex h-2.5 w-2.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
              <span class="text-xs font-bold text-slate-600 tracking-wide uppercase">{{ texts().badge }}</span>
            </div>
            
            <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-8 animate-slide-up">
              {{ texts().titleStart }}
              <br/>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#84d6ea] to-cyan-500">{{ texts().titleHighlight }}</span>
            </h1>
            
            <p class="text-lg text-slate-600 leading-relaxed max-w-xl mb-10 animate-slide-up opacity-0" style="animation-delay: 150ms; animation-fill-mode: forwards;">
               {{ texts().description }}
            </p>
            
            <!-- Mobile Visual (Cinematic Style) -->
            <div class="lg:hidden w-full max-w-md mx-auto relative z-10 mb-8">
               <!-- Browser Frame -->
               <div class="relative bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl shadow-2xl overflow-hidden animate-float">
                   <!-- Browser Header -->
                   <div class="h-10 bg-white/50 border-b border-slate-100 flex items-center px-4 gap-2">
                      <div class="flex gap-1.5">
                        <div class="w-2.5 h-2.5 rounded-full bg-red-400/80"></div>
                        <div class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></div>
                        <div class="w-2.5 h-2.5 rounded-full bg-green-400/80"></div>
                      </div>
                      <div class="flex-1 mx-4 h-5 bg-slate-200/50 rounded-md"></div>
                   </div>
                   
                   <!-- Content -->
                   <div class="p-6 bg-slate-50/50 flex flex-col items-center justify-center relative gap-6 overflow-hidden">
                      <!-- Landscape Background -->
                      <div class="absolute inset-0 z-0">

                         <img src="assets/picture/4bb2c1d0-537a-49d6-90d3-4344d150d667.png" class="w-full h-full object-cover opacity-50" alt="Landscape">
                         <div class="absolute inset-0 bg-white/40 backdrop-blur-[1px]"></div>
                      </div>

                      
                       
                       <img src="assets/picture/logo1.png" alt="Logo" class="w-[20rem] h-[12rem] object-contain drop-shadow-2xl filter brightness-110 relative z-10"> 
                       
                       <div class="flex flex-col w-full gap-2 relative z-10" style="margin-top: -30px";>
                          <a href="#contact" class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-base shadow-lg hover:bg-slate-800 active:scale-95 transition-all w-full mt-4">
                            {{ texts().btnPrimary }}
                          </a>
                          <a href="#portfolio" class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/80 backdrop-blur text-slate-700 font-bold text-base border border-slate-200 hover:bg-white active:bg-slate-100 transition-all w-full">
                            {{ texts().btnSecondary }}
                          </a>
                       </div>

                       <div class="flex items-center gap-4 relative z-10">
                          <div class="flex -space-x-2">
                             <img class="w-8 h-8 rounded-full border-2 border-white object-cover" src="assets/picture/969-100x100.jpg" alt="User">
                             <img class="w-8 h-8 rounded-full border-2 border-white object-cover" src="assets/picture/117-100x100.jpg" alt="User">
                             <img class="w-8 h-8 rounded-full border-2 border-white object-cover" src="assets/picture/137-100x100.jpg" alt="User">
                          </div>
                          <div class="text-xs text-slate-600 font-medium">
                             <span class="font-bold text-slate-900">2000+</span> {{ texts().trust }}
                          </div>
                       </div>
                   </div>
               </div>
            </div>

            <div class="hidden lg:flex flex-row gap-4 animate-slide-up opacity-0" style="animation-delay: 300ms; animation-fill-mode: forwards;">
              <a href="#contact" class="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-slate-900 text-white font-bold text-base shadow-lg hover:bg-slate-800 hover:scale-[1.02] active:scale-95 transition-all w-full sm:w-auto">
                {{ texts().btnPrimary }}
              </a>
              <a href="#portfolio" class="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white/80 backdrop-blur text-slate-700 font-bold text-base border border-slate-200 hover:border-slate-300 hover:bg-white active:bg-slate-100 transition-all w-full sm:w-auto">
                {{ texts().btnSecondary }}
              </a>
            </div>

            <!-- Trust Indicators -->
            <div class="hidden lg:flex mt-8 pt-8 border-t border-slate-200/60 items-center gap-6 animate-slide-up opacity-0" style="animation-delay: 500ms; animation-fill-mode: forwards;">
               <div class="flex -space-x-3">
                  <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="assets/picture/969-100x100.jpg" alt="User">
                  <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="assets/picture/117-100x100.jpg" alt="User">
                  <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="assets/picture/137-100x100.jpg" alt="User">
               </div>
               <div class="text-sm text-slate-600 font-medium">
                  <span class="font-bold text-slate-900">2000+</span> {{ texts().trust }}
               </div>
            </div>
          </div>

          <!-- Interactive Visual (Advertising & Design Theme) -->
          <div class="relative hidden lg:block perspective-1000" (mouseleave)="resetTilt()">
             <div class="relative w-full aspect-[1.1/1] max-w-[650px] mx-auto transition-transform duration-100 ease-out preserve-3d"
                  [style.transform]="tiltTransform()">
                
                <!-- Main Creator Card -->
                <div class="absolute inset-0 bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col transform translate-z-0">
                   <!-- Top Bar -->
                   <div class="h-14 bg-white/50 border-b border-slate-100 flex items-center justify-between px-6">
                      <div class="flex items-center gap-3">
                        <div class="w-3 h-3 rounded-full bg-slate-300"></div>
                        <div class="h-4 w-32 bg-slate-200/50 rounded-full"></div>
                      </div>
                      <div class="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">Draft Mode</div>
                   </div>
                   
                   <!-- Ad Content Preview -->
                   <div class="flex-1 p-8">
                      <!-- Ad Header -->
                      <div class="flex items-center gap-4 mb-6">
                         <div class="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
                         <div>
                            <div class="h-4 w-40 bg-slate-900/10 rounded mb-2"></div>
                            <div class="h-3 w-20 bg-slate-900/5 rounded"></div>
                         </div>
                      </div>
                      
                      <!-- Ad Image Area -->
                      <div class="w-full aspect-video rounded-2xl bg-slate-100 relative overflow-hidden mb-6 group">
                         <img src="assets/picture/br/16.png" class="w-full h-full object-cover opacity-80 mix-blend-overlay">
                         <div class="absolute inset-0 flex items-center justify-center">
                            <img src="assets/picture/logo.png" alt="Logo" class="w-[30rem] h-[30rem] object-contain drop-shadow-2xl">
                         </div>
                      </div>
                      
                      <!-- Ad Stats -->
                      <div class="flex items-center justify-between border-t border-slate-100 pt-6">
                         <div class="text-center">
                            <p class="text-xs text-slate-400 font-bold uppercase">Reach</p>
                            <p class="text-lg font-bold text-slate-800">12.5k</p>
                         </div>
                         <div class="text-center">
                            <p class="text-xs text-slate-400 font-bold uppercase">Clicks</p>
                            <p class="text-lg font-bold text-slate-800">842</p>
                         </div>
                         <div class="text-center">
                            <p class="text-xs text-slate-400 font-bold uppercase">CTR</p>
                            <p class="text-lg font-bold text-green-500">+4.2%</p>
                         </div>
                      </div>
                   </div>
                </div>

                <!-- Floating Palette (Design Element) -->
                <div class="absolute -right-6 top-20 bg-white/90 backdrop-blur p-4 rounded-2xl border border-white shadow-xl transform translate-z-20 animate-float" style="animation-delay: 1s">
                   <div class="flex flex-col gap-3">
                      <div class="w-8 h-8 rounded-full bg-indigo-500 shadow-sm border-2 border-white"></div>
                      <div class="w-8 h-8 rounded-full bg-cyan-400 shadow-sm border-2 border-white"></div>
                      <div class="w-8 h-8 rounded-full bg-purple-400 shadow-sm border-2 border-white"></div>
                   </div>
                </div>

                <!-- Floating Success Badge (Advertising Element) -->
                <div class="absolute -left-8 bottom-32 bg-white/90 backdrop-blur px-5 py-3 rounded-xl border border-white shadow-xl transform translate-z-10 animate-float" style="animation-delay: 0s">
                   <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                         <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <div>
                         <p class="text-xs text-slate-500 font-bold uppercase">Campaign Status</p>
                         <p class="text-sm font-bold text-slate-900">Active & Growing</p>
                      </div>
                   </div>
                </div>

             </div>
          </div>

        </div>
      </div>
    </section>
  `,
  styles: [`
    .perspective-1000 {
      perspective: 1000px;
    }
    .preserve-3d {
      transform-style: preserve-3d;
    }
    .translate-z-0 { transform: translateZ(0); }
    .translate-z-10 { transform: translateZ(30px); }
    .translate-z-20 { transform: translateZ(60px); }
    
    @keyframes float {
      0%, 100% { transform: translateY(0) translateZ(30px); }
      50% { transform: translateY(-10px) translateZ(30px); }
    }
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
    @keyframes slow-zoom {
      0% { transform: scale(1); }
      100% { transform: scale(1.15); }
    }
    .animate-slow-zoom {
      animation: slow-zoom 20s linear infinite alternate;
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  langService = inject(LanguageService);

  // Background Images for Slideshow - Nature / Landscape themes
  backgroundImages = [
    'assets/picture/br/bg.png',
    'assets/picture/br/26.png',
    'assets/picture/br/27.png',
    'assets/picture/br/28.png'
  ];
  
  currentImageIndex = signal(0);
  private intervalId: any;

  ngOnInit() {
    this.startSlideshow();
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  startSlideshow() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex.update(i => (i + 1) % this.backgroundImages.length);
    }, 6000);
  }

  // Mouse Interaction State
  mouseX = signal(0);
  mouseY = signal(0);
  
  tiltTransform = computed(() => {
    const x = this.mouseX(); 
    const y = this.mouseY(); 
    const rotateY = x * 8;
    const rotateX = -y * 8;
    return `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  onMouseMove(event: MouseEvent) {
    const { innerWidth, innerHeight } = window;
    const x = (event.clientX / innerWidth) * 2 - 1; 
    const y = (event.clientY / innerHeight) * 2 - 1; 
    this.mouseX.set(x);
    this.mouseY.set(y);
  }

  resetTilt() {
    this.mouseX.set(0);
    this.mouseY.set(0);
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      badge: isEn ? 'Creative Ad Solutions' : '创意广告推广方案',
      titleStart: isEn ? 'Mastering Your' : '全面提升',
      titleHighlight: isEn ? 'Brand Presence' : '品牌影响力',
      description: isEn 
        ? 'Binarhythm combines cutting-edge technology with aesthetic design. We craft digital experiences that capture attention and drive real business growth.'
        : 'Binarhythm 将尖端技术与美学设计相结合。我们打造引人注目的广告内容，推动您的业务增长。',
      btnPrimary: isEn ? 'Start Project' : '定制推广',
      btnSecondary: isEn ? 'Our Work' : '查看案例',
      trust: isEn ? 'Happy Clients' : '满意客户'
    };
  });
}
