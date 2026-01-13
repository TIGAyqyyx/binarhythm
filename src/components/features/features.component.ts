import { Component, ChangeDetectionStrategy, inject, computed, ElementRef, AfterViewInit, ViewChildren, QueryList, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';

interface ServiceItem {
  title: string;
  description: string;
  fullDescription: string;
  features: string[];
  images: string[];
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="features" class="relative py-12 lg:py-24 overflow-hidden">
      
      <!-- Dynamic Background -->
      <div class="absolute inset-0 z-0 pointer-events-none">
        @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[2500ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom" alt="Background">
          </div>
        }
        <!-- Glass Overlay for Readability -->
        <div class="absolute inset-0 bg-slate-50/85 backdrop-blur-[3px]"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/90"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="text-center max-w-3xl mx-auto mb-10 lg:mb-20 reveal-on-scroll" #revealItem>
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur border border-white shadow-sm mb-6">
             <span class="relative flex h-2 w-2">
               <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
               <span class="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
             </span>
             <span class="text-xs font-bold text-slate-600 tracking-wide uppercase">{{ texts().label }}</span>
          </div>
          <h3 class="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight drop-shadow-sm">{{ texts().headline }}</h3>
          <p class="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto font-medium">{{ texts().subhead }}</p>
        </div>

        <!-- Service Cards Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          @for (service of services(); track service.title; let i = $index) {
            <div (click)="openDrawer(service)" 
                 class="group relative h-full reveal-on-scroll cursor-pointer perspective-1000" 
                 #revealItem 
                 [style.transitionDelay]="(i * 100) + 'ms'">
              
              <!-- Glass Card -->
              <div class="relative bg-white/90 backdrop-blur-xl rounded-3xl p-3 border border-white/60 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col hover:bg-white">
                 
                 <!-- Image Area -->
                 <div class="h-52 w-full rounded-2xl overflow-hidden relative bg-slate-200 mb-6 shadow-inner">
                    <div class="absolute inset-0 bg-slate-300 animate-pulse" *ngIf="!service.images[0]"></div>
                    <img [src]="service.images[0]" [alt]="service.title" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
                    
                    <!-- Overlay Badge -->
                    <div class="absolute inset-0 bg-indigo-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                       <span class="bg-white/95 backdrop-blur text-indigo-900 text-xs font-bold px-5 py-2.5 rounded-full shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                          {{ texts().viewDetails }}
                       </span>
                    </div>
                 </div>

                 <!-- Content -->
                 <div class="px-4 pb-4 flex-grow flex flex-col">
                    <h4 class="text-xl font-display font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{{ service.title }}</h4>
                    <p class="text-slate-600 leading-relaxed text-sm line-clamp-3 mb-6 flex-grow font-medium">{{ service.description }}</p>
                    
                    <div class="pt-4 border-t border-slate-200/50 flex justify-between items-center mt-auto">
                       <span class="text-xs font-bold text-slate-500 uppercase tracking-wider group-hover:text-indigo-600 transition-colors">Learn More</span>
                       <div class="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-300">
                          <svg class="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                       </div>
                    </div>
                 </div>
              </div>

            </div>
          }
        </div>
      </div>

      <!-- Enhanced Drawer Overlay -->
      <div class="fixed inset-0 z-[100] transition-opacity duration-300" 
           [class.pointer-events-none]="!selectedService()"
           [class.opacity-0]="!selectedService()"
           [class.opacity-100]="selectedService()">
           
        <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
             (click)="closeDrawer()"></div>

        <!-- Left Panel: Details -->
        <div class="absolute top-0 left-0 h-full w-full md:w-1/2 bg-white/95 backdrop-blur-xl shadow-2xl transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col border-r border-white/20 z-20"
             [class.-translate-x-full]="!selectedService()"
             [class.translate-x-0]="selectedService()">
             
             @if (selectedService()) {
               <!-- Header -->
               <div class="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-white/80 backdrop-blur sticky top-0 z-10">
                  <h3 class="text-2xl font-display font-bold text-slate-900">{{ selectedService()!.title }}</h3>
                  <button (click)="closeDrawer()" class="md:hidden p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-900">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
               </div>

               <!-- Scrollable Content -->
               <div class="flex-grow overflow-y-auto overscroll-contain bg-slate-50/50 p-8 space-y-10">
                    
                    <!-- Mobile Gallery Preview -->
                    <div class="md:hidden relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg mb-2 cursor-pointer group" (click)="showMobileGallery.set(true)">
                      <img [src]="selectedService()!.images[0]" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                      <div class="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                         <div class="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-slate-900 shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all">
                           <svg class="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                           {{ texts().viewGallery }} ({{ selectedService()!.images.length }})
                         </div>
                      </div>
                    </div>

                    <div>
                      <h4 class="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-4 flex items-center gap-2">
                        <span class="w-8 h-[1px] bg-indigo-500"></span>
                        {{ texts().drawerOverview }}
                      </h4>
                      <p class="text-slate-600 leading-relaxed text-lg">{{ selectedService()!.fullDescription }}</p>
                    </div>

                    <div class="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                      <h4 class="text-sm font-bold uppercase tracking-wider text-slate-900 mb-6">{{ texts().drawerFeatures }}</h4>
                      <ul class="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                        @for (feature of selectedService()!.features; track feature) {
                          <li class="flex items-start gap-3 text-slate-600 text-sm font-medium">
                             <div class="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
                             </div>
                             <span>{{ feature }}</span>
                          </li>
                        }
                      </ul>
                    </div>

                    <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-8 text-white text-center shadow-xl shadow-indigo-900/20 relative overflow-hidden group">
                       <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
                       <div class="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-indigo-500/30 transition-colors duration-700"></div>
                       <div class="relative z-10">
                           <h4 class="text-2xl font-display font-bold mb-3">{{ texts().drawerCtaTitle }}</h4>
                           <p class="text-indigo-200 mb-8 max-w-md mx-auto">{{ texts().drawerCtaDesc }}</p>
                           <a href="#contact" (click)="closeDrawer()" class="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-slate-900 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg active:scale-95 duration-200">
                             {{ texts().drawerCtaBtn }}
                             <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                           </a>
                       </div>
                    </div>
                    <div class="h-10"></div>
               </div>
             }
        </div>

        <!-- Right Panel: Gallery -->
        <div class="absolute top-0 right-0 h-full w-full md:w-1/2 bg-slate-900 backdrop-blur-xl shadow-2xl transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) hidden md:flex flex-col border-l border-white/10 z-20"
             [class.translate-x-full]="!selectedService()"
             [class.translate-x-0]="selectedService()"
             [class.hidden]="!showMobileGallery()"
             [class.flex]="showMobileGallery()">
             
             @if (selectedService()) {
               <!-- Close Button for Desktop -->
               <button (click)="closeDrawer()" class="absolute top-6 right-6 z-30 p-2 rounded-full bg-black/20 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md border border-white/10 hidden md:block">
                  <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
               </button>

               <!-- Mobile Navigation Buttons -->
               <button (click)="showMobileGallery.set(false)" class="md:hidden absolute top-6 left-6 z-30 p-2 rounded-full bg-black/20 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md border border-white/10">
                  <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
               </button>
               <button (click)="closeDrawer()" class="md:hidden absolute top-6 right-6 z-30 p-2 rounded-full bg-black/20 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md border border-white/10">
                  <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
               </button>

               <!-- Zoom Controls -->
               <div class="absolute top-6 left-6 z-30 flex items-center gap-2 bg-slate-900/50 backdrop-blur-md rounded-full p-1.5 border border-white/10 shadow-lg">
                  <button (click)="adjustZoom(-0.1)" class="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" aria-label="Zoom Out">
                      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" /></svg>
                  </button>
                  <span class="text-xs font-mono text-white w-10 text-center select-none">{{ (zoomLevel() * 100).toFixed(0) }}%</span>
                  <button (click)="adjustZoom(0.1)" class="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" aria-label="Zoom In">
                      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                  </button>
                  <button (click)="resetZoom()" class="px-3 h-8 flex items-center justify-center rounded-full bg-white/10 text-white text-xs hover:bg-white/20 transition-colors ml-1" aria-label="Reset Zoom">
                      Reset
                  </button>
               </div>

               <div class="flex-grow relative bg-slate-900 overflow-hidden w-full h-full">
                  <!-- Scrollable Image Area -->
                  <div class="w-full h-full overflow-auto flex p-4 md:p-12 custom-scrollbar">
                    <img [src]="selectedService()!.images[activeImageIndex()]" 
                         class="transition-all duration-200 ease-out rounded-lg shadow-2xl m-auto"
                         [style.width.%]="zoomLevel() * 100"
                         [style.height]="'auto'"
                         [style.max-width]="'none'">
                  </div>
                  
                  <!-- Navigation -->
                  @if (selectedService()!.images.length > 1) {
                    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 p-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10 shadow-lg z-30">
                      @for (img of selectedService()!.images; track img; let i = $index) {
                        <button (click)="activeImageIndex.set(i)" 
                                class="w-2 h-2 rounded-full transition-all"
                                [class.bg-white]="activeImageIndex() === i"
                                [class.bg-white/40]="activeImageIndex() !== i"></button>
                      }
                    </div>
                    <button (click)="prevImage()" class="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur border border-white/10 z-30">
                       <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <button (click)="nextImage()" class="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur border border-white/10 z-30">
                       <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                    </button>
                  }
               </div>
             }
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
    .custom-scrollbar::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  `]
})
export class FeaturesComponent implements AfterViewInit, OnInit, OnDestroy {
  langService = inject(LanguageService);
  @ViewChildren('revealItem') revealItems!: QueryList<ElementRef>;
  selectedService = signal<ServiceItem | null>(null);
  activeImageIndex = signal(0);
  zoomLevel = signal(1);
  showMobileGallery = signal(false);

  // Background Images
  backgroundImages = [
    'assets/picture/br/7.png',
    'assets/picture/br/8.png',
    'assets/picture/br/9.png'
  ];
  currentImageIndex = signal(0);
  private intervalId: any;
  private observer: IntersectionObserver | null = null;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex.update(i => (i + 1) % this.backgroundImages.length);
    }, 7000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.observer) this.observer.disconnect();
  }

  ngAfterViewInit() {
    this.setupObserver();
    this.revealItems.changes.subscribe(() => this.setupObserver());
  }

  setupObserver() {
    if (this.observer) this.observer.disconnect();
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.1 });
    this.revealItems.forEach(item => this.observer?.observe(item.nativeElement));
  }

  openDrawer(service: ServiceItem) {
    this.selectedService.set(service);
    this.activeImageIndex.set(0);
    this.zoomLevel.set(1);
    this.showMobileGallery.set(false);
    document.body.style.overflow = 'hidden';
  }

  closeDrawer() {
    this.selectedService.set(null);
    document.body.style.overflow = '';
  }

  nextImage() {
    const current = this.activeImageIndex();
    const total = this.selectedService()!.images.length;
    this.activeImageIndex.set((current + 1) % total);
  }

  prevImage() {
    const current = this.activeImageIndex();
    const total = this.selectedService()!.images.length;
    this.activeImageIndex.set((current - 1 + total) % total);
  }

  adjustZoom(delta: number) {
    this.zoomLevel.update(v => {
      const newZoom = v + delta;
      return Math.max(0.2, Math.min(3, newZoom));
    });
  }

  resetZoom() {
    this.zoomLevel.set(1);
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      label: isEn ? 'Our Services' : '服务项目',
      headline: isEn ? 'Professional Digital Solutions' : '专业的推广方案',
      subhead: isEn ? 'We provide professional digital solutions to help your business stand out in a competitive market.' : '我们提供专业的广告方案，帮助您的商家在激烈的市场竞争中脱颖而出。',
      swipeHint: isEn ? 'Tap cards to view details' : '点击卡片查看详情',
      viewDetails: isEn ? 'View Details' : '查看详情',
      drawerOverview: isEn ? 'Overview' : '项目概览',
      drawerFeatures: isEn ? 'Key Features' : '核心功能',
      drawerCtaTitle: isEn ? 'Ready to get started?' : '准备好开始了吗？',
      drawerCtaDesc: isEn ? 'Contact us today to discuss how we can help your business grow.' : '立即联系我们，探讨如何帮助您的业务增长。',
      drawerCtaBtn: isEn ? 'Get a Quote' : '获取报价',
      viewGallery: isEn ? 'View Gallery' : '查看更多'
    };
  });

  services = computed<ServiceItem[]>(() => {
    const isEn = this.langService.currentLang() === 'en';
    return [
    {
      title: isEn ? 'Unique Design' : '独特设计',
      description: isEn ? 'We create beautiful and powerful designs to ensure your brand stands out.' : '我们创造美观而强大的设计，确保您的品牌脱颖而出。',
      fullDescription: isEn 
        ? 'Our design team focuses on creating a unique visual identity that resonates with your target audience. We combine color psychology, modern layout trends, and user-centric principles to deliver designs that are not just beautiful, but also functional and conversion-oriented.' 
        : '我们的设计团队专注于创造与目标受众产生共鸣的独特视觉识别。我们结合色彩心理学、现代布局趋势和以用户为中心的原则，提供不仅美观，而且功能强大、以转化为导向的设计。',
      features: isEn 
        ? ['Custom Brand Identity', 'Responsive Layouts', 'UX/UI Optimization', 'Interactive Elements'] 
        : ['定制品牌识别', '视觉优化', '创意策略', '个性化定制'],
      images: [
        'assets/picture/alc/微信图片_20260103095706_1326_40.png',
        'assets/picture/alc/微信图片_2026-01-03_100901_387.png',
        'assets/picture/alc/微信图片_2026-01-03_100919_187.png',
        'assets/picture/alc/微信图片_20260103095753_1327_40.png',
        'assets/picture/alc/微信图片_20260103095835_1328_40.png',
        'assets/picture/alc/微信图片_20260103095903_1329_40.png',
        'assets/picture/alc/微信图片_20260103100127_1333_40.png',
        'assets/picture/alc/微信图片_2026-01-03_100909_894.png'
      ]
    },
    {
      title: isEn ? 'Client Success Collaboration' : '客户协作',
      description: isEn ? 'We achieve excellence through seamless communication and proactive coordination, ensuring projects not only meet but exceed expectations.' : '我们通过无缝沟通与主动协调，确保项目不仅满足而且超越您的期望。',
      fullDescription: isEn
        ? 'We believe the foundation of a successful project is transparent and continuous dialogue with our clients. Our dedicated managers ensure alignment at every stage, turning feedback into actionable insights. This collaborative approach not only delivers outstanding results but also fosters trust and builds long-term partnerships, as reflected in our consistently high client satisfaction and referral rates.'
        : '我们相信，项目成功的基础在于与客户保持透明、持续的对话。我们的专属客户经理确保在每个阶段都保持一致，将反馈转化为切实可行的见解。这种协作方式不仅能交付出色的成果，更能建立信任并促成长期伙伴关系。',
      features: isEn
        ? ['Dedicated Communication Framework', 'Proactive Project Coordination', 'Structured Feedback Integration', 'Client Testimonial & Case Studies']
        : ['专属沟通框架', '主动式项目协调', '结构化反馈整合', '客户评价与案例见证'],
      images: ['assets/picture/f/微信图片_2026-01-03_101143_791.jpg',
               'assets/picture/f/f1.jpg',
               'assets/picture/f/微信图片_2026-01-03_101128_475.jpg',
               'assets/picture/f/微信图片_2026-01-03_101211_466.jpg',
               'assets/picture/f/微信图片_2026-01-03_101225_495.jpg',
               'assets/picture/f/微信图片_2026-01-03_101254_291.jpg',
               'assets/picture/f/微信图片_2026-01-03_101304_441.jpg',
               'assets/picture/f/微信图片_2026-01-03_101324_734.jpg',
               'assets/picture/f/微信图片_2026-01-03_101328_852.jpg',
               'assets/picture/f/微信图片_2026-01-03_101344_863.jpg',
               'assets/picture/f/微信图片_2026-01-03_101403_856.jpg',
               'assets/picture/f/微信图片_20260103095707_446_1.jpg',
               'assets/picture/f/微信图片_20260103095716_1633_9.jpg',
               'assets/picture/f/微信图片_20260103095753_447_1.jpg',
               'assets/picture/f/微信图片_20260103095832_448_1.jpg',
               'assets/picture/f/微信图片_20260103095916_449_1.jpg',
      ]
    },
    {
      title: isEn ? 'Web Development' : '网站开发',
      description: isEn ? 'We craft exquisite, mobile-first web experiences that showcase your shop’s unique charm, attract more customers, and build lasting trust.' : '我们打造精致美观、移动优先的网页体验，展现您店铺的独特魅力，吸引更多客户，并建立持久的信任。',
      fullDescription: isEn
        ? 'In today’s mobile-centric world, your shop’s first impression is often made on a small screen. We specialize in creating fast-loading, visually stunning mobile websites that tell your brand story, highlight your products, and make every interaction effortless. From intuitive navigation to seamless checkout and integrated trust signals (like reviews and secure badges), we build digital storefronts designed to convert visitors into loyal customers.'
        : '在当今以移动为中心的世界里，客户对店铺的第一印象往往来自于手机屏幕。我们专注于打造加载迅速、视觉惊艳的移动端网站，讲述您的品牌故事，突出您的产品优势，并让每一次交互都轻松自如。从直观的导航到流畅的结账流程，再到集成客户评价和安全标识等信任信号，我们构建的数字店面旨在将访客转化为忠诚客户。',
      features: isEn
        ? ['Mobile-First Responsive Design', 'High-Fidelity Visual Storytelling', 'Trust-Building Elements Integration', 'Performance & SEO Optimization']
        : ['移动优先的响应式设计', '高保真视觉叙事', '信任建立元素集成', '性能与SEO优化'],
      images: ['assets/picture/44.png',
               'assets/picture/55.png',
               'assets/picture/1.png',
               'assets/picture/22.png',
               'assets/picture/33.png',
               'assets/picture/66.png',
               'assets/picture/77.png',
               'assets/picture/88.png',
               'assets/picture/99.png',
      ]
    },
    {
      title: isEn ? 'Event Planning' : '活动策划',
       description: isEn ? 'We create stunning digital graphics for online use, including business card images and holiday promotional posters, to enhance your visual presence on the web.' : '我们为线上使用创作精美的数字图形，包括名片图片和节假日促销海报，以增强您在网络上的视觉形象。',
      fullDescription: isEn
        ? 'Power up your online branding and marketing with custom digital graphics. We design visuals tailored for screens—from profile-ready business card images for LinkedIn or email signatures to eye-catching holiday sale posters for social media and websites. Our designs are optimized for digital engagement, ensuring they look sharp on any device and help you capture attention, convey professionalism, and drive clicks in the digital space.'
        : '用定制的数字图形增强您的线上品牌与营销。我们专为屏幕显示设计视觉内容——从适用于LinkedIn或邮件签名档的精美名片图片，到为社交媒体和网站打造的吸睛节假日促销海报。我们的设计针对数字互动优化，确保在任何设备上都清晰醒目，帮助您在数字领域吸引目光、传递专业形象并促进点击。',
      features: isEn
        ? ['Online Business Card & Poster Design', 'Social Media & Web Format Optimization', 'Platform-Specific Sizing (e.g., LinkedIn, Instagram)', 'Digital-Only Asset Delivery']
        : ['名片与海报设计', '社交媒体与网页格式优化', '特定平台尺寸适配', '快速交付'],
      images: ['assets/picture/alcc/微信图片_20260108104834_1095_12.png',
               'assets/picture/alcc/微信图片_20260103100220_1335_40.png',
               'assets/picture/alcc/微信图片_20260103100228_1336_40.png',
               'assets/picture/alcc/微信图片_20260103100135_1334_40.png',
               'assets/picture/alcc/微信图片_20260103100123_1332_40.png',
               'assets/picture/alcc/微信图片_20260103100119_1331_40.png',
               'assets/picture/alcc/微信图片_20260103100228_1336_40.png',
               'assets/picture/alcc/微信图片_20251231060625_1014_12.png',
      ]
    },
    {
      title: isEn ? 'Online Booking' : '在线预约',
      description: isEn ? 'Provide a convenient online booking system that allows your customers to book services anytime.' : '提供便捷的在线预约系统，让您的客户随时预约服务。',
      fullDescription: isEn
        ? 'Streamline your operations with our automated booking system. Reduce no-shows with automated reminders, manage staff schedules efficiently, and allow customers to book 24/7 without phone tag.'
        : '利用我们的自动预约系统简化您的运营。通过自动提醒减少爽约，高效管理员工日程，并允许客户全天候预约，无需电话确认。',
      features: isEn
        ? ['24/7 Availability', 'SMS/Email Reminders', 'Staff Management', 'Payment Integration']
        : ['24 小时可用', '邮件提醒', '简单快捷', '在线支付'],
      images: ['assets/picture/set2.png',
               'assets/picture/set1.png',
      ]
    },
    {
      title: isEn ? 'Platform Promotion' : '主流平台推广',
      description: isEn ? 'Increase your brand visibility and attract more potential customers through multi-channel marketing.' : '通过多渠道营销提高您的品牌知名度，吸引更多潜在客户。',
      fullDescription: isEn
        ? 'We help you navigate the complex digital landscape. By leveraging Google Ads, Social Media, and local SEO, we drive targeted traffic to your business, increasing visibility and generating qualified leads.'
        : '我们帮助您在复杂的数字环境中导航。通过利用 Google 广告、社交媒体和本地 SEO，我们将目标流量引导至您的业务，提高知名度并产生高质量的潜在客户。',
      features: isEn
        ? ['Google Ads Management', 'Social Media Strategy', 'Local SEO', 'Performance Analytics']
        : ['Google 广告管理', '社交媒体策略', '本地 SEO', '绩效分析'],
      images: ['assets/picture/f2.png',
               'assets/picture/f.png',
               'assets/picture/x1.png',
               'assets/picture/ins.png',
               'assets/picture/ins2.png',
               'assets/picture/yp.png',
      ]
    }
  ]});
}
