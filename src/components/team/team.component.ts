import { Component, ChangeDetectionStrategy, inject, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="team" class="relative py-12 lg:py-24 overflow-hidden">
      <!-- Dynamic Background -->
      <div class="absolute inset-0 z-0 pointer-events-none">
         @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[2500ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom" alt="Team Background">
          </div>
         }
         <div class="absolute inset-0 bg-slate-50/90 backdrop-blur-[2px]"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-8 lg:mb-16">
          <h2 class="text-cyan-600 font-semibold tracking-wide uppercase text-sm mb-3">{{ texts().label }}</h2>
          <h3 class="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{{ texts().headline }}</h3>
          <p class="text-slate-600">{{ texts().subhead }}</p>
        </div>

        <!-- Mobile Interaction Hint -->
        <div class="md:hidden flex items-center justify-center gap-2 text-cyan-600 text-sm font-medium mb-4 animate-pulse">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          <span>{{ texts().swipeHint }}</span>
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>

        <!-- Horizontal Scroll for Mobile -->
        <div class="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 -mx-4 px-4 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-6 md:overflow-visible md:pb-0 md:mx-0 md:px-0 no-scrollbar">
          @for (member of members(); track member.name) {
            <div class="min-w-[75vw] sm:min-w-[300px] md:min-w-0 snap-center bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-cyan-900/5 transition-all duration-300 text-center group h-full flex flex-col items-center overflow-hidden">
              <!-- Top color bar -->
              <div class="h-2 w-full bg-gradient-to-r from-cyan-400 to-blue-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              
              <div class="p-6 flex flex-col items-center flex-grow">
                <div class="w-32 h-32 mx-auto mb-5 rounded-full overflow-hidden border-4 border-slate-50 group-hover:border-cyan-100 transition-colors shadow-inner">
                   <img [src]="member.image" [alt]="member.name" class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700">
                </div>
                <h4 class="text-lg font-bold text-slate-900 mb-1">{{ member.name }}</h4>
                <span class="text-xs font-bold text-cyan-600 uppercase tracking-widest block mb-4">{{ member.role }}</span>
                <p class="text-xs text-slate-500 leading-relaxed px-2">{{ member.description }}</p>
              </div>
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
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `]
})
export class TeamComponent implements OnInit, OnDestroy {
  langService = inject(LanguageService);

  backgroundImages = [
    'assets/picture/br/13.png',
    'assets/picture/br/14.png',
    'assets/picture/br/15.png'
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

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      label: isEn ? 'Our Team' : '我们的团队',
      headline: isEn ? 'Meet the Experts' : '遇见专家团队',
      subhead: isEn ? 'Professionals passionate about delivering exceptional results.' : '充满激情、致力于交付卓越成果的专业人士。',
      swipeHint: isEn ? 'Swipe to explore' : '左右滑动查看更多'
    };
  });

  members = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return [
    { 
      name: 'Eva', 
      role: isEn ? 'Senior Sales Specialist' : '高级销售专家', 
      image: 'assets/picture/Eva.jpg', 
      description: isEn ? 'Served 80+ clients, helping increase business volume by 40% on average.' : '服务过80+客户，专业细心，帮助业务量平均增长40%。'
    },
    { 
      name: 'Jack', 
      role: isEn ? 'Sales Consultant' : '销售顾问', 
      image: 'assets/picture/Jack.jpg',
      description: isEn ? 'Tailors solutions for clients, helping them achieve 40% business growth.' : '为客户量身定制解决方案，助力实现40%的业务增长。'
    },
    { 
      name: 'Helen', 
      role: isEn ? 'Client Manager' : '客户经理', 
      image: 'assets/picture/Helen.jpg',
      description: isEn ? 'Focuses on chain spas, reducing management costs by an average of 30%.' : '专注于连锁SPA，服务过120+客户，帮助业务量平均增长40%。'
    },
    { 
      name: 'Ian', 
      role: isEn ? 'Business Development' : '业务拓展', 
      image: 'assets/picture/Lan.jpg',
      description: isEn ? 'Creates growth opportunities and helps spas increase client volume.' : '创造增长机会，帮助SPA店增加客流量。'
    },
    { 
      name: 'TIGA', 
      role: isEn ? 'Lead Web Designer' : '首席网页设计师', 
      image: 'assets/picture/TIGA.jpg',
      description: isEn ? 'Creates intuitive portals. Helped individual therapists double client volume.' : '打造直观店铺网站。帮助店铺客流量翻倍。'
    },
    { 
      name: 'MOMO', 
      role: isEn ? 'Graphic Designer' : '平台推广专员', 
      image: 'assets/picture/MOMO.jpg',
      description: isEn ? 'Visual language expert. Poster series increased social interaction by 200%.' : '熟悉各主流平台推流规则，为您打造最佳方案。'
    },
     { 
      name: 'Alice', 
      role: isEn ? 'Creative Designer' : '创意设计师', 
      image: 'assets/picture/Alice.jpg',
      description: isEn ? 'Cross-cultural visual marketing. Helped clients achieve 65% business growth.' : '视觉语言专家。跨文化视觉营销。海报系列使社交互动增加了200%。'
    },
    { 
      name: 'Molly', 
      role: isEn ? 'Tech Ops Specialist' : '技术运维专家', 
      image: 'assets/picture/Molly.jpg',
      description: isEn ? 'Ensures 99.9% system stability and reduces maintenance time by 40%.' : '专业Google ADS投放专家,根据您店铺定位制定专业置顶方案。'
    },
    { 
      name: 'Owen', 
      role: isEn ? 'Sales Specialist' : '销售专家', 
      image: 'assets/picture/Owen.jpg',
      description: isEn ? 'Excels at listening to client needs and quickly formulating practical promotion plans.' : '擅长倾听客户需求并快速制定切实可行的推广计划。'
    },
    { 
      name: 'Mike', 
      role: isEn ? 'Regional Sales Director' : '区域销售总监', 
      image: 'assets/picture/Mike.jpg',
      description: isEn ? 'Led team to help multiple chain stores achieve sell-out performance from day one.' : '带领团队帮助多家连锁店从第一天起就实现业绩爆满。'
    },
    { 
      name: 'Anna', 
      role: isEn ? 'Senior Sales Specialist' : '高级销售专家', 
      image: 'assets/picture/Anna.jpg',
      description: isEn ? 'Designed "Meridian Wellness" flyers generating 50+ appointment calls in the first week.' : '设计的"经络养生"传单在第一周就带来了50+预约电话。'
    },
    { 
      name: 'Domi', 
      role: isEn ? 'Senior Sales Specialist' : '高级销售专家', 
      image: 'assets/picture/Domi.jpg',
      description: isEn ? 'Excels at integrating multi-channel resources to increase brand exposure rapidly.' : '擅长整合多渠道资源，快速提升品牌曝光度。'
    }
  ]});
}